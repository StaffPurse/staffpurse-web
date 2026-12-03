import { createClient, SupabaseClient } from '@supabase/supabase-js';

import type { MerkleProof, VerifiableRecord } from './merkle';

export interface AnchorBatch {
  batch_date: string;
  root_hash: string;
  total_records: number;
  stellar_transaction_hash: string | null;
  anchored_at: string;
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set');
  }

  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }

  return client;
}

/**
 * Reads a single spend record, including the inclusion proof the anchor job
 * stored for it.
 */
export async function fetchRecord(id: string): Promise<VerifiableRecord | null> {
  const { data, error } = await getClient()
    .from('transaction_cache')
    .select('id, bmoni_transaction_id, stellar_transaction_hash, amount_ngn, occurred_at, merkle_proof')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw new Error(`reading record ${id} failed: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  return {
    id: data.id,
    transaction_id: data.stellar_transaction_hash ?? data.bmoni_transaction_id,
    amount_ngn: data.amount_ngn,
    occurred_at: data.occurred_at,
    merkle_proof: (data.merkle_proof as MerkleProof | null) ?? null,
  } as VerifiableRecord;
}

/**
 * Reads the anchored batch that covers a record, which is what supplies the
 * transaction hash for the explorer link.
 */
export async function fetchBatch(batchDate: string): Promise<AnchorBatch | null> {
  const { data, error } = await getClient()
    .from('anchored_batches')
    .select('batch_date, root_hash, total_records, stellar_transaction_hash, anchored_at')
    .eq('batch_date', batchDate)
    .maybeSingle();

  if (error) {
    throw new Error(`reading batch ${batchDate} failed: ${error.message}`);
  }

  return (data as AnchorBatch | null) ?? null;
}

/**
 * Counts the anchored batches, which is what the dashboard reports instead of
 * a hardcoded figure.
 */
export async function countAnchoredBatches(): Promise<number> {
  const { count, error } = await getClient()
    .from('anchored_batches')
    .select('batch_date', { count: 'exact', head: true });

  if (error) {
    throw new Error(`counting anchored batches failed: ${error.message}`);
  }

  return count ?? 0;
}

/**
 * Reads the most recently anchored batches for the audit feed.
 */
export async function fetchRecentBatches(limit = 10): Promise<AnchorBatch[]> {
  const { data, error } = await getClient()
    .from('anchored_batches')
    .select('batch_date, root_hash, total_records, stellar_transaction_hash, anchored_at')
    .order('batch_date', { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`reading the audit feed failed: ${error.message}`);
  }

  return (data ?? []) as AnchorBatch[];
}
