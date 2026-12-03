"use client";

import React from "react";

const repos = [
  {
    name: "staffpurse-app",
    title: "Mobile App & Backend",
    description: "Flutter mobile app for staff spend management, plus Supabase Edge Functions for syncing Stellar payments and anchoring Merkle roots.",
    tech: ["Flutter", "Dart", "Supabase", "Deno", "Stellar SDK"],
    color: "neo-yellow",
    href: "https://github.com/StaffPurse/staffpurse-app",
    stats: { commits: "300+", tests: "8", ci: "green" },
  },
  {
    name: "staffpurse-web",
    title: "Verification Dashboard",
    description: "Public dashboard for verifying spend records against on-chain Merkle roots. Real-time Merkle proof verification with Soroban RPC.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Stellar SDK", "Supabase"],
    color: "neo-pink",
    href: "https://github.com/StaffPurse/staffpurse-web",
    stats: { commits: "200+", tests: "17", ci: "green" },
  },
  {
    name: "staffpurse-contracts",
    title: "Soroban Anchor Contract",
    description: "Rust smart contract on Stellar Soroban that anchors daily Merkle roots. TTL extension, admin rotation, event emission.",
    tech: ["Rust", "Soroban", "Stellar", "WASM"],
    color: "neo-blue",
    href: "https://github.com/StaffPurse/staffpurse-contracts",
    stats: { commits: "100+", tests: "8", ci: "green" },
  },
];

const architecture = [
  { step: "1", title: "Staff spends", desc: "Staff member sends XLM payment on Stellar testnet", color: "neo-yellow" },
  { step: "2", title: "Sync", desc: "sync-stellar pulls payments from Horizon into transaction_cache", color: "neo-pink" },
  { step: "3", title: "Batch", desc: "anchor-batch hashes records into a Merkle tree", color: "neo-blue" },
  { step: "4", title: "Anchor", desc: "Merkle root submitted to Soroban contract on Stellar", color: "neo-green" },
  { step: "5", title: "Verify", desc: "Dashboard recomputes proof and checks against on-chain root", color: "neo-purple" },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-neo-black text-neo-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Hero */}
        <div className="space-y-4">
          <div className="inline-block bg-neo-cyan text-neo-black px-3 py-1 text-xs font-bold uppercase tracking-widest border-3 border-neo-black shadow-neo-sm">
            Documentation
          </div>
          <h1 className="text-5xl sm:text-7xl font-display leading-none tracking-tight">
            <span className="block text-neo-white">STAFFPURSE</span>
            <span className="block text-neo-cyan glow-blue">DOCS.</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Verifiable spend management for Nigeria&apos;s informal micro-businesses. Three repositories,
            one mission: prove every expense with cryptography, not trust.
          </p>
        </div>

        {/* Architecture flow */}
        <div className="space-y-4">
          <h2 className="text-3xl font-display text-neo-yellow">HOW IT WORKS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {architecture.map((item, i) => (
              <div
                key={item.step}
                className={`bg-surface-1 p-4 border-3 border-neo-black shadow-neo hover:shadow-neo-lg transition-all hover:-translate-y-1 tilt-3d`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`w-8 h-8 bg-${item.color} text-neo-black flex items-center justify-center font-display text-lg border-2 border-neo-black mb-2`}>
                  {item.step}
                </div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-neo-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Repos */}
        <div className="space-y-4">
          <h2 className="text-3xl font-display text-neo-pink">REPOSITORIES</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {repos.map((repo, i) => (
              <div
                key={repo.name}
                className="bg-surface-1 border-4 border-neo-black shadow-neo-lg hover:shadow-neo-xl transition-all hover:-translate-y-2 tilt-3d p-6 space-y-4"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 bg-${repo.color} border-2 border-neo-black`} />
                  <h3 className="font-display text-xl">{repo.name}</h3>
                </div>
                <p className="text-sm text-zinc-400">{repo.description}</p>
                <div className="flex flex-wrap gap-2">
                  {repo.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-bold uppercase tracking-wider px-2 py-1 bg-surface-2 border border-zinc-700 text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 text-xs text-zinc-500">
                  <span>{repo.stats.commits} commits</span>
                  <span>{repo.stats.tests} tests</span>
                  <span className="text-neo-green font-bold">{repo.stats.ci}</span>
                </div>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block px-4 py-2 text-sm font-bold uppercase tracking-wider bg-${repo.color} text-neo-black border-2 border-neo-black shadow-neo-sm hover:shadow-neo hover:-translate-y-0.5 transition-all`}
                >
                  View on GitHub ↗
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="space-y-4">
          <h2 className="text-3xl font-display text-neo-green">QUICK LINKS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Live Dashboard", href: "https://staffpurse.github.io/staffpurse-web/", color: "neo-yellow" },
              { title: "Contracts README", href: "https://github.com/StaffPurse/staffpurse-contracts#readme", color: "neo-blue" },
              { title: "App README", href: "https://github.com/StaffPurse/staffpurse-app#readme", color: "neo-pink" },
              { title: "Web README", href: "https://github.com/StaffPurse/staffpurse-web#readme", color: "neo-green" },
            ].map((link) => (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block p-4 bg-surface-1 border-3 border-neo-black shadow-neo hover:shadow-neo-lg hover:-translate-y-1 transition-all text-center font-bold uppercase tracking-wider text-sm`}
              >
                {link.title} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="space-y-4">
          <h2 className="text-3xl font-display text-neo-orange">TECH STACK</h2>
          <div className="bg-surface-1 p-6 border-4 border-neo-black shadow-neo-lg">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                "Flutter", "Next.js", "Supabase", "Stellar", "Soroban", "Rust",
                "TypeScript", "Deno", "Tailwind", "PostgreSQL", "GitHub Actions", "Vitest",
              ].map((tech) => (
                <div
                  key={tech}
                  className="bg-neo-black p-3 border-2 border-neo-yellow/30 text-center text-sm font-bold text-neo-yellow hover:bg-neo-yellow hover:text-neo-black transition-colors cursor-default"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}