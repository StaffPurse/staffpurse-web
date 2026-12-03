import { sha256 } from 'js-sha256';

export interface MerkleProofStep {
  position: 'left' | 'right';
  data: string;
}

export type MerkleProof = MerkleProofStep[];

export interface VerifiableRecord {
  id: string;
  bmoni_transaction_id: string;
  amount_ngn: number | string;
  occurred_at: string;
  merkle_proof: MerkleProof | null;
}

function normalize(hex: string): string {
  return (hex.startsWith('0x') ? hex.slice(2) : hex).toLowerCase();
}

function hexToBytes(hex: string): Uint8Array {
  const clean = normalize(hex);
  if (clean.length % 2 !== 0 || !/^[0-9a-f]*$/.test(clean)) {
    throw new Error('expected an even length hex string');
  }

  const bytes = new Uint8Array(clean.length / 2);
  for (let index = 0; index < bytes.length; index++) {
    bytes[index] = parseInt(clean.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

export function combineHashes(leftHex: string, rightHex: string): string {
  const left = hexToBytes(leftHex);
  const right = hexToBytes(rightHex);

  const combined = new Uint8Array(left.length + right.length);
  combined.set(left, 0);
  combined.set(right, left.length);

  return sha256(combined);
}

/**
 * The exact string hashed for a spend record leaf.
 *
 * This must stay identical to `recordLeafPayload` in the anchor job, otherwise a
 * record that is genuinely anchored would verify as a mismatch. Amounts come back
 * as BIGINT strings and timestamps in whatever offset they were stored with, so
 * both are normalised before hashing.
 */
export function recordLeafPayload(record: VerifiableRecord): string {
  const amount = Number(record.amount_ngn);
  if (!Number.isFinite(amount)) {
    throw new Error(`record ${record.id} has a non numeric amount`);
  }

  const occurredAt = new Date(record.occurred_at);
  if (Number.isNaN(occurredAt.getTime())) {
    throw new Error(`record ${record.id} has a non timestamp occurrence time`);
  }

  return [
    record.id,
    record.bmoni_transaction_id,
    amount.toFixed(2),
    occurredAt.toISOString(),
  ].join('|');
}

export function hashRecordLeaf(record: VerifiableRecord): string {
  return sha256(recordLeafPayload(record));
}

/**
 * Recomputes the root from a leaf and its proof, and compares it with the root
 * that is anchored on chain.
 */
export function verifyProof(leafHex: string, proof: MerkleProof, rootHex: string): boolean {
  let current = normalize(leafHex);

  for (const step of proof) {
    const sibling = normalize(step.data);
    current =
      step.position === 'left'
        ? combineHashes(sibling, current)
        : combineHashes(current, sibling);
  }

  return current === normalize(rootHex);
}
