'use client';

import React, { useState } from 'react';

import { VerificationBadge, VerificationStatus } from './VerificationBadge';
import { utcBatchDate } from '../utils/dates';
import { hashRecordLeaf, verifyProof, VerifiableRecord } from '../utils/merkle';
import { fetchBatch, fetchRecord, isSupabaseConfigured } from '../utils/supabase';
import { anchoredContractId, readDailyRoot } from '../utils/soroban';

interface VerificationOutcome {
  status: VerificationStatus | 'idle';
  message: string;
  txHash?: string | null;
}

const IDLE: VerificationOutcome = {
  status: 'idle',
  message: 'Enter a record id to check it against the root anchored on Stellar.',
};

export const SpendRecordsTable: React.FC = () => {
  const [recordId, setRecordId] = useState('');
  const [outcome, setOutcome] = useState<VerificationOutcome>(IDLE);
  const [isChecking, setIsChecking] = useState(false);

  async function checkRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const id = recordId.trim();
    if (!id) {
      setOutcome({ status: 'invalid', message: 'Enter a record id first.' });
      return;
    }

    if (!isSupabaseConfigured()) {
      setOutcome({
        status: 'invalid',
        message:
          'This deployment has no Supabase credentials, so there are no records to check. Copies deployed from the repository with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY set can verify records.',
      });
      return;
    }

    setIsChecking(true);
    setOutcome({ status: 'loading', message: `Reading record ${id}...` });

    try {
      const record: VerifiableRecord | null = await fetchRecord(id);
      if (!record) {
        setOutcome({ status: 'invalid', message: `No record with id ${id} exists.` });
        return;
      }

      if (!record.merkle_proof || record.merkle_proof.length === 0) {
        setOutcome({
          status: 'pending',
          message: 'This record is stored but has not been batched and anchored yet.',
        });
        return;
      }

      // The anchor job buckets records by UTC day, so a record stored with an
      // offset near midnight belongs to the neighbouring date.
      const batchDate = utcBatchDate(record.occurred_at);
      const batch = await fetchBatch(batchDate);
      const onChainRoot = await readDailyRoot(batchDate);

      if (!onChainRoot) {
        setOutcome({
          status: 'pending',
          message: `No root is anchored on chain for ${batchDate} yet.`,
          txHash: batch?.stellar_transaction_hash ?? null,
        });
        return;
      }

      if (batch && batch.root_hash !== onChainRoot) {
        setOutcome({
          status: 'invalid',
          message: `The dashboard has ${batch.root_hash} for ${batchDate} but the contract holds ${onChainRoot}.`,
          txHash: batch.stellar_transaction_hash,
        });
        return;
      }

      const leaf = hashRecordLeaf(record);
      const verified = verifyProof(leaf, record.merkle_proof, onChainRoot);

      setOutcome(
        verified
          ? {
              status: 'verified',
              message: `The proof for ${id} recomputes to the root anchored for ${batchDate}.`,
              txHash: batch?.stellar_transaction_hash ?? null,
            }
          : {
              status: 'invalid',
              message: `The proof for ${id} does not recompute to the root anchored for ${batchDate}, so the stored record has changed since it was batched.`,
              txHash: batch?.stellar_transaction_hash ?? null,
            },
      );
    } catch (cause) {
      setOutcome({
        status: 'invalid',
        message: cause instanceof Error ? cause.message : 'checking the record failed',
      });
    } finally {
      setIsChecking(false);
    }
  }

  const contractId = anchoredContractId();

  return (
    <div className="border border-zinc-800 rounded-xl overflow-hidden">
      <form onSubmit={checkRecord} className="p-4 border-b border-zinc-800 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={recordId}
            onChange={(event) => setRecordId(event.target.value)}
            placeholder="Spend record id"
            aria-label="Spend record id"
            className="w-full sm:flex-1 px-3 py-2 text-sm bg-surface-1 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-600 transition-colors"
          />
          <button
            type="submit"
            disabled={isChecking}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-zinc-100 text-zinc-900 hover:bg-white disabled:opacity-50 transition-colors"
          >
            {isChecking ? 'Checking...' : 'Verify record'}
          </button>
        </div>

        <p className="text-xs text-zinc-500">
          Verification runs in this tab: the record and its inclusion proof come from Supabase, the
          root comes from the contract
          {contractId ? ` at ${contractId.slice(0, 8)}...` : ' (NEXT_PUBLIC_CONTRACT_ID is not set)'}.
        </p>
      </form>

      <div className="p-4 flex items-start gap-3" aria-live="polite">
        {outcome.status === 'idle' ? (
          <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-zinc-500" />
        ) : (
          <span className="mt-0.5">
            <VerificationBadge
              status={outcome.status === 'loading' ? 'loading' : outcome.status}
              txHash={outcome.txHash ?? undefined}
            />
          </span>
        )}
        <p className="text-sm text-zinc-400">{outcome.message}</p>
      </div>
    </div>
  );
};
