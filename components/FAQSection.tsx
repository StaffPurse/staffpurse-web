"use client";

import React from "react";

const FAQ_ITEMS = [
  {
    q: "How does verification work?",
    a: "The dashboard fetches a spend record and its Merkle proof from Supabase, then queries the StaffPurse Soroban contract on Stellar for the daily root. It recomputes the root from the record hash and proof. If it matches the on-chain root, the record is verified.",
  },
  {
    q: "What is a Merkle root?",
    a: "A Merkle root is a single 32-byte hash that summarises a tree of hashed records. By anchoring this root on-chain, we prove that every record in the batch existed at that point in time and has not been modified since.",
  },
  {
    q: "What data is stored on-chain?",
    a: "Only the 32-byte Merkle root hash and the batch date. No employee names, receipt images, amounts, or any PII ever touch the blockchain.",
  },
  {
    q: "When are batches anchored?",
    a: "A daily cron job runs at 00:05 UTC. It collects all un-anchored records, builds the Merkle tree, and submits the root to the Soroban contract on Stellar testnet.",
  },
  {
    q: "Which network is this deployed on?",
    a: "Currently on Stellar Soroban testnet. The architecture is designed for mainnet deployment once auditing is complete.",
  },
  {
    q: "Can I verify records without an account?",
    a: "Yes. The dashboard is fully public. No login, wallet, or account is required to verify any record.",
  },
];

export const FAQSection: React.FC = () => {
  return (
    <div className="faq">
      {FAQ_ITEMS.map((item, i) => (
        <div key={i} className="faq__item">
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}
    </div>
  );
};