"use client";

import React, { useEffect, useState, useRef } from "react";

import { AuditFeed } from "../components/AuditFeed";
import { FAQSection } from "../components/FAQSection";
import { SpendRecordsTable } from "../components/SpendRecordsTable";
import {
  AnchorBatch,
  countAnchoredBatches,
  fetchRecentBatches,
  isSupabaseConfigured,
} from "../utils/supabase";

const NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || "testnet";

export default function HomePage() {
  const [batches, setBatches] = useState<AnchorBatch[]>([]);
  const [batchCount, setBatchCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setError(
        "This deployment has no Supabase credentials. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, or open the copy deployed from the repository.",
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
        setError(cause instanceof Error ? cause.message : "reading anchored batches failed");
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const latest = batches[0];

  return (
    <div className="min-h-screen bg-neo-black text-neo-white overflow-hidden relative noise-overlay">
      {/* Animated background grid */}
      <div className="fixed inset-0 grid-bg opacity-50 pointer-events-none" />

      {/* Floating 3D shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-32 h-32 border-4 border-neo-yellow bg-neo-yellow/10 float-3d"
          style={{
            top: "10%",
            left: "5%",
            transform: `translate(${mousePos.x * 0.02}px, ${mousePos.y * 0.02}px)`,
          }}
        />
        <div
          className="absolute w-24 h-24 border-4 border-neo-pink bg-neo-pink/10 float-3d"
          style={{
            top: "60%",
            right: "8%",
            animationDelay: "1s",
            transform: `translate(${mousePos.x * -0.015}px, ${mousePos.y * -0.015}px)`,
          }}
        />
        <div
          className="absolute w-20 h-20 border-4 border-neo-blue bg-neo-blue/10 float-3d rotate-45"
          style={{
            bottom: "20%",
            left: "15%",
            animationDelay: "2s",
            transform: `translate(${mousePos.x * 0.01}px, ${mousePos.y * 0.01}px)`,
          }}
        />
        <div
          className="absolute w-16 h-16 border-4 border-neo-green bg-neo-green/10 float-3d"
          style={{
            top: "30%",
            right: "20%",
            animationDelay: "0.5s",
            transform: `translate(${mousePos.x * -0.02}px, ${mousePos.y * 0.01}px)`,
          }}
        />
      </div>

      {/* Marquee banner */}
      <div className="relative z-10 bg-neo-yellow text-neo-black border-b-4 border-neo-black overflow-hidden py-2">
        <div className="marquee whitespace-nowrap flex gap-8 font-display text-sm tracking-wider">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="mx-4">
              ⚡ STAFFPURSE — VERIFIABLE SPEND MANAGEMENT ON STELLAR ⚡
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Hero Section */}
        <div ref={heroRef} className="space-y-6 perspective-container">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Title block */}
            <div className="flex-1 space-y-4">
              <div className="inline-block bg-neo-pink text-neo-black px-3 py-1 text-xs font-bold uppercase tracking-widest border-3 border-neo-black shadow-neo-sm animate-bounce-in">
                Spend Verification Dashboard
              </div>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display leading-none tracking-tight">
                <span className="block text-neo-white">VERIFY</span>
                <span className="block text-neo-yellow glow-yellow">EVERY</span>
                <span className="block text-neo-pink glow-pink">PENNY.</span>
              </h1>
              <p className="text-lg sm:text-xl text-zinc-400 max-w-xl leading-relaxed">
                Every corporate expense is committed to a daily Merkle tree and anchored on the Stellar
                blockchain. No trust required. Verify it yourself.
              </p>
            </div>

            {/* Stats cards with 3D effect */}
            <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
              <div className="bg-neo-yellow text-neo-black p-6 border-4 border-neo-black shadow-neo-lg tilt-3d animate-slide-in-right stagger-1">
                <div className="text-4xl font-display">{batchCount ?? "—"}</div>
                <div className="text-xs font-bold uppercase tracking-wider mt-1">Batches Anchored</div>
              </div>
              <div className="bg-neo-blue text-neo-black p-6 border-4 border-neo-black shadow-neo-lg tilt-3d animate-slide-in-right stagger-2">
                <div className="text-4xl font-display">
                  {latest ? latest.total_records : "—"}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider mt-1">Latest Records</div>
              </div>
              <div className="bg-neo-green text-neo-black p-6 border-4 border-neo-black shadow-neo-lg tilt-3d animate-slide-in-right stagger-3">
                <div className="text-4xl font-display">{NETWORK.toUpperCase()}</div>
                <div className="text-xs font-bold uppercase tracking-wider mt-1">Network</div>
              </div>
              <div className="bg-neo-purple text-neo-black p-6 border-4 border-neo-black shadow-neo-lg tilt-3d animate-slide-in-right stagger-4">
                <div className="text-4xl font-display">
                  {isLoading ? "..." : "LIVE"}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider mt-1">Status</div>
              </div>
            </div>
          </div>

          {/* Error banner */}
          {error && (
            <div className="bg-neo-red text-neo-black p-4 border-4 border-neo-black shadow-neo font-bold animate-bounce-in">
              ⚠ {error}
            </div>
          )}
        </div>

        {/* Latest batch info */}
        {latest && (
          <div className="bg-neo-white text-neo-black p-6 border-4 border-neo-black shadow-neo-xl animate-slide-up">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Latest Anchored Batch</div>
                <div className="text-2xl font-display">{latest.batch_date}</div>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="bg-neo-yellow px-3 py-1 border-2 border-neo-black text-sm font-bold">
                  {latest.total_records} records
                </span>
                <span className="bg-neo-blue px-3 py-1 border-2 border-neo-black text-sm font-bold font-mono">
                  {latest.root_hash.slice(0, 12)}...
                </span>
                {latest.stellar_transaction_hash && (
                  <a
                    href={`https://stellar.expert/explorer/testnet/tx/${latest.stellar_transaction_hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-neo-green px-3 py-1 border-2 border-neo-black text-sm font-bold hover:bg-neo-green/80 transition-colors"
                  >
                    View on Stellar ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Audit Feed */}
        <div className="animate-slide-up stagger-2">
          <AuditFeed batches={batches} />
        </div>

        {/* Spend Records Table */}
        <div className="animate-slide-up stagger-3">
          <SpendRecordsTable />
        </div>

        {/* FAQ */}
        <div className="animate-slide-up stagger-4">
          <FAQSection />
        </div>

        {/* Footer */}
        <footer className="border-t-4 border-neo-yellow pt-8 pb-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="font-display text-2xl text-neo-yellow">STAFFPURSE</div>
            <div className="text-sm text-zinc-500">
              Verifiable spend management on Stellar.{" "}
              <a href="https://github.com/StaffPurse" className="text-neo-pink underline hover:text-neo-pink/80">
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}