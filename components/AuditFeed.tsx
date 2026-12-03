'use client';

import React from 'react';

import { ExternalLinkIcon } from './VerificationBadge';
import { getExplorerTxUrl } from '../utils/explorer';
import type { AnchorBatch } from '../utils/supabase';

export interface AuditFeedProps {
  batches: AnchorBatch[];
  isLoading: boolean;
  error: string | null;
}

function shortHash(hash: string): string {
  return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
}

export const AuditFeed: React.FC<AuditFeedProps> = ({ batches, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="border border-zinc-800 rounded-xl p-6 text-sm text-zinc-500">
        Reading anchored batches...
      </div>
    );
  }

  if (error) {
    return (
      <div className="border border-red-500/20 bg-red-500/5 rounded-xl p-6 text-sm text-red-400">
        {error}
      </div>
    );
  }

  if (batches.length === 0) {
    return (
      <div className="border border-zinc-800 rounded-xl p-6 text-sm text-zinc-500">
        Nothing is anchored yet. Anchored batches appear here once the daily job has submitted a root
        for a date with spend records.
      </div>
    );
  }

  return (
    <div className="border border-zinc-800 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-1 text-zinc-500 text-xs uppercase tracking-wide">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Batch date</th>
              <th scope="col" className="px-4 py-3 font-medium">Records</th>
              <th scope="col" className="px-4 py-3 font-medium">Merkle root</th>
              <th scope="col" className="px-4 py-3 font-medium">Anchor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {batches.map((batch) => (
              <tr key={batch.batch_date}>
                <td className="px-4 py-3 font-mono text-xs text-zinc-300">{batch.batch_date}</td>
                <td className="px-4 py-3 text-zinc-400">{batch.total_records}</td>
                <td className="px-4 py-3 font-mono text-xs text-zinc-400" title={batch.root_hash}>
                  {shortHash(batch.root_hash)}
                </td>
                <td className="px-4 py-3">
                  {batch.stellar_transaction_hash ? (
                    <a
                      href={getExplorerTxUrl(batch.stellar_transaction_hash)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
                    >
                      View transaction
                      <ExternalLinkIcon />
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-500">No transaction hash stored</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
