"use client";

import React from "react";
import type { AnchorBatch } from "../utils/supabase";

interface AuditFeedProps {
  batches: AnchorBatch[];
}

export const AuditFeed: React.FC<AuditFeedProps> = ({ batches }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h2 className="text-3xl font-display text-neo-yellow">AUDIT FEED</h2>
        <div className="h-1 flex-1 bg-neo-yellow/30" />
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
          Newest first
        </span>
      </div>

      {batches.length === 0 ? (
        <div className="bg-surface-1 p-6 border-4 border-neo-yellow/30 text-center">
          <p className="text-zinc-500 font-bold">No anchored batches yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {batches.map((batch, i) => (
            <div
              key={batch.batch_date}
              className="bg-surface-1 p-4 border-3 border-neo-black shadow-neo hover:shadow-neo-lg transition-all duration-200 hover:-translate-y-1 tilt-3d"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="bg-neo-yellow text-neo-black px-3 py-1 border-2 border-neo-black font-bold text-sm">
                    {batch.batch_date}
                  </div>
                  <span className="text-zinc-400 text-sm">
                    {batch.total_records} records
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <code className="text-xs font-mono text-neo-blue bg-surface-2 px-2 py-1 border border-zinc-700">
                    {batch.root_hash.slice(0, 16)}...
                  </code>
                  {batch.stellar_transaction_hash && (
                    <a
                      href={`https://stellar.expert/explorer/testnet/tx/${batch.stellar_transaction_hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neo-green text-sm font-bold hover:underline"
                    >
                      TX ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};