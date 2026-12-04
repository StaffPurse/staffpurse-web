"use client";

import React from "react";
import type { AnchorBatch } from "../utils/supabase";
import { getExplorerTxUrl } from "../utils/explorer";

interface AuditFeedProps {
  batches: AnchorBatch[];
}

export const AuditFeed: React.FC<AuditFeedProps> = ({ batches }) => {
  return (
    <div>
      {batches.length === 0 ? (
        <div style={{ background: "var(--p-surface)", borderRadius: "var(--r-md)", padding: "var(--s-5)", textAlign: "center" }}>
          <p className="t-body muted">No anchored batches yet.</p>
        </div>
      ) : (
        <div className="grid">
          {batches.map((batch) => (
            <div
              key={batch.batch_date}
              className="card card--row card--open span-6"
              style={{ padding: "var(--s-4)" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--s-2)" }}>
                <h3 style={{ fontSize: "var(--t-card)" }}>{batch.batch_date}</h3>
                <span style={{ background: "var(--p-accent)", color: "var(--p-accent-ink)", padding: "2px 8px", borderRadius: "var(--r-sm)", fontSize: "var(--t-small)", fontWeight: 500 }}>
                  {batch.total_records} records
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--t-small)", color: "var(--p-muted)", wordBreak: "break-all", marginBottom: "var(--s-3)" }}>
                {batch.root_hash.slice(0, 24)}...
              </div>
              {batch.stellar_transaction_hash && (
                <a
                  href={getExplorerTxUrl(batch.stellar_transaction_hash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                  style={{ fontSize: "var(--t-small)" }}
                >
                  View transaction on Stellar
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};