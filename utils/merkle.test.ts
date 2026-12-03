import { describe, expect, it } from 'vitest';

import { combineHashes, hashRecordLeaf, recordLeafPayload, verifyProof } from './merkle';

const recordA = {
  id: 'a1',
  bmoni_transaction_id: 'tx-a',
  amount_ngn: '2500',
  occurred_at: '2026-09-08T14:22:10Z',
  merkle_proof: [],
};

const recordB = {
  id: 'b2',
  bmoni_transaction_id: 'tx-b',
  amount_ngn: 15400,
  occurred_at: '2026-09-08T16:40:02+01:00',
  merkle_proof: [],
};

// Computed with Node's crypto over the same payloads, not with this module, so
// a change to the hashing order or to the payload format fails here.
const LEAF_A = '8933cd6e63a01928324254a76c085e876a5395406dd09b17e8f68a84db996d27';
const LEAF_B = '476e327d6f7901bcb24f237b0515a580fcc12af3e9f589fa6cbbac53e6b648ca';
const ROOT_AB = '2ebd6a67254ec18c58744534cefadf926a4a33549d9e88146bb5bf6690d7f2c4';

describe('record leaf', () => {
  it('normalises the amount and the timestamp', () => {
    expect(recordLeafPayload(recordA)).toBe('a1|tx-a|2500.00|2026-09-08T14:22:10.000Z');
    expect(recordLeafPayload(recordB)).toBe('b2|tx-b|15400.00|2026-09-08T15:40:02.000Z');
  });

  it('hashes to the leaf the anchor job stores', () => {
    expect(hashRecordLeaf(recordA)).toBe(LEAF_A);
    expect(hashRecordLeaf(recordB)).toBe(LEAF_B);
  });

  it('changes when the amount changes', () => {
    expect(hashRecordLeaf({ ...recordA, amount_ngn: 2501 })).not.toBe(LEAF_A);
  });

  it('rejects a non numeric amount', () => {
    expect(() => recordLeafPayload({ ...recordA, amount_ngn: 'not-a-number' })).toThrow();
  });
});

describe('proof verification', () => {
  it('combines leaves in the same order as the anchor job', () => {
    expect(combineHashes(LEAF_A, LEAF_B)).toBe(ROOT_AB);
  });

  it('verifies a right hand sibling proof', () => {
    const proof = [{ position: 'right' as const, data: LEAF_B }];
    expect(verifyProof(LEAF_A, proof, ROOT_AB)).toBe(true);
  });

  it('verifies a left hand sibling proof', () => {
    const proof = [{ position: 'left' as const, data: LEAF_A }];
    expect(verifyProof(LEAF_B, proof, ROOT_AB)).toBe(true);
  });

  it('rejects a proof for a record that changed after batching', () => {
    const tampered = hashRecordLeaf({ ...recordA, amount_ngn: 9999 });
    const proof = [{ position: 'right' as const, data: LEAF_B }];
    expect(verifyProof(tampered, proof, ROOT_AB)).toBe(false);
  });

  it('rejects a tampered sibling', () => {
    const proof = [{ position: 'right' as const, data: 'a'.repeat(64) }];
    expect(verifyProof(LEAF_A, proof, ROOT_AB)).toBe(false);
  });

  it('rejects a proof against a different root', () => {
    const proof = [{ position: 'right' as const, data: LEAF_B }];
    expect(verifyProof(LEAF_A, proof, 'b'.repeat(64))).toBe(false);
  });
});
