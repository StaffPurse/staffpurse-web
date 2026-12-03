'use client';

import React, { useEffect, useState } from 'react';

import { AuditFeed } from '../components/AuditFeed';
import { FAQSection } from '../components/FAQSection';
import { SpendRecordsTable } from '../components/SpendRecordsTable';
import {
  AnchorBatch,
  countAnchoredBatches,
  fetchRecentBatches,
  isSupabaseConfigured,
} from '../utils/supabase';

const NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || 'testnet';

export default function HomePage() {
  const [batches, setBatches] = useState<AnchorBatch[]>([]);
  const [batchCount, setBatchCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setError(
        'This deployment has no Supabase credentials. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, or open the copy deployed from the repository.',
      );
      setIsLoading(false);
      return;
    }

    let active = true;

    Promise.all([fetchRecentBatches(10), countAnchoredBatches()])
      .then(([recent, total]) => {
        if (!active) return;
        setBatches(recent);
        setBatchCount(total);
        setIsLoading(false);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setError(cause instanceof Error ? cause.message : 'reading anchored batches failed');
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const latest = batches[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Spend Verification Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-400 max-w-2xl">
          Every corporate expense is committed to a daily Merkle tree and anchored on Stellar.
          Verify any record against the on-chain root.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface-1 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500 font-medium uppercase tracking-wide">
            Batches anchored
          </p>
          <p className="mt-2 text-2xl font-bold" aria-live="polite">
            {batchCount === null ? '—' : batchCount.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {error ? 'Unavailable for this deployment' : 'Read from anchored_batches'}
          </p>
        </div>
        <div className="bg-surface-1 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500 font-medium uppercase tracking-wide">
            Latest anchor
          </p>
          <p className="mt-2 text-2xl font-bold">
            {latest ? latest.batch_date : '—'}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {latest
              ? `${latest.total_records} records committed`
              : error
                ? 'Unavailable for this deployment'
                : 'No batch anchored yet'}
          </p>
        </div>
        <div className="bg-surface-1 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500 font-medium uppercase tracking-wide">Network</p>
          <p className="mt-2 text-2xl font-bold">Stellar {NETWORK}</p>
          <p className="mt-1 text-xs text-zinc-500">
            Leaves hash a record id, amount and time: no employee data
          </p>
        </div>
      </div>

      {/* Verifier */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold">Verify a record</h2>
          {!error && !isLoading && (
            <span className="flex items-center gap-1.5 text-xs text-zinc-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Connected
            </span>
          )}
        </div>
        <SpendRecordsTable />
      </div>

      {/* Audit feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold">Audit feed</h2>
          <span className="text-xs text-zinc-500">Newest first</span>
        </div>
        <AuditFeed batches={batches} isLoading={isLoading} error={error} />
      </div>

      {/* FAQ */}
      <FAQSection />
    </div>
  );
}
