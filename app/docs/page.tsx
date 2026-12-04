"use client";

import React from "react";

const repos = [
  {
    name: "staffpurse-app",
    title: "Mobile App & Backend",
    description: "Flutter mobile app for staff spend management, plus Supabase Edge Functions for syncing Stellar payments and anchoring Merkle roots.",
    tech: ["Flutter", "Dart", "Supabase", "Deno", "Stellar SDK"],
    href: "https://github.com/StaffPurse/staffpurse-app",
  },
  {
    name: "staffpurse-web",
    title: "Verification Dashboard",
    description: "Public dashboard for verifying spend records against on-chain Merkle roots. Real-time Merkle proof verification with Soroban RPC.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Stellar SDK", "Supabase"],
    href: "https://github.com/StaffPurse/staffpurse-web",
  },
  {
    name: "staffpurse-contracts",
    title: "Soroban Anchor Contract",
    description: "Rust smart contract on Stellar Soroban that anchors daily Merkle roots. TTL extension, admin rotation, event emission.",
    tech: ["Rust", "Soroban", "Stellar", "WASM"],
    href: "https://github.com/StaffPurse/staffpurse-contracts",
  },
];

const steps = [
  { step: "1", title: "Staff spends", desc: "A staff member sends an XLM payment on Stellar testnet." },
  { step: "2", title: "Sync", desc: "sync-stellar pulls payments from Horizon into the transaction cache." },
  { step: "3", title: "Batch", desc: "anchor-batch hashes records into a Merkle tree." },
  { step: "4", title: "Anchor", desc: "The Merkle root is submitted to a Soroban contract on Stellar." },
  { step: "5", title: "Verify", desc: "The dashboard recomputes the proof and checks against the on-chain root." },
];

export default function DocsPage() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top">
            <img src="/staffpurse-web/favicon.svg" alt="" width={24} height={24} />
            StaffPurse
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="/staffpurse-web/">Dashboard</a></div>
            <div className="nav__item"><a className="nav__link" href="#repos">Repositories</a></div>
            <div className="nav__item"><a className="nav__link" href="#architecture">Architecture</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="https://github.com/StaffPurse" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <a className="skip-link" href="#architecture">Skip to content</a>
        <section className="hero hero--split" data-enter="true" aria-labelledby="docs-h">
          <div className="wrap">
            <div className="hero-text grid hero-split">
              <div className="hero-copy span-5">
                <h1 id="docs-h">StaffPurse documentation.</h1>
                <p className="t-lead">Verifiable spend management for Nigeria&apos;s informal micro-businesses. Three repositories, one mission: prove every expense with cryptography.</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#architecture">How it works<svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8"/><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg></a>
                  <a className="btn btn--secondary" href="#repos">Repositories</a>
                </div>
              </div>
              <div className="hero-visual span-6 start-7">
                <div className="panel" style={{ display: "flex", height: "100%", alignItems: "center", justifyContent: "center", padding: "var(--s-6)" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "var(--t-h2)", color: "var(--p-accent)", fontWeight: 500, marginBottom: "var(--s-3)" }}>3 repos</div>
                    <div style={{ fontSize: "var(--t-body)", color: "var(--p-muted)" }}>App, web, contracts</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="architecture" aria-labelledby="arch-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="arch-h">How it works. <span className="muted">Five steps, end to end.</span></h2>
            </div>
            <div className="grid" style={{ marginTop: "var(--s-6)" }}>
              {steps.map((item) => (
                <div key={item.step} className="card card--row card--open span-4" style={{ textAlign: "center" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--p-accent)", color: "var(--p-accent-ink)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto var(--s-3)", fontWeight: 600, fontSize: "var(--t-body)" }}>
                    {item.step}
                  </div>
                  <h3 style={{ marginBottom: "var(--s-2)" }}>{item.title}</h3>
                  <p className="t-small muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="repos" aria-labelledby="repos-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="repos-h">Repositories. <span className="muted">Three repos, one system.</span></h2>
            </div>
            <div className="grid" style={{ marginTop: "var(--s-6)" }}>
              {repos.map((repo) => (
                <div key={repo.name} className="card card--row card--open span-4">
                  <h3 style={{ marginBottom: "var(--s-2)" }}>{repo.name}</h3>
                  <p className="t-small muted" style={{ marginBottom: "var(--s-3)" }}>{repo.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s-2)", marginBottom: "var(--s-4)" }}>
                    {repo.tech.map((t) => (
                      <span key={t} style={{ fontSize: "var(--t-small)", padding: "2px 8px", background: "var(--p-surface)", borderRadius: "var(--r-sm)", color: "var(--p-muted)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={repo.href} target="_blank" rel="noopener noreferrer" className="btn btn--secondary" style={{ width: "100%", justifyContent: "center" }}>
                    View on GitHub
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="stack-h">Tech stack. <span className="muted">What we build with.</span></h2>
            </div>
            <div className="grid" style={{ marginTop: "var(--s-6)" }}>
              {["Flutter", "Next.js", "Supabase", "Stellar", "Soroban", "Rust", "TypeScript", "Deno", "Tailwind", "PostgreSQL", "GitHub Actions", "Vitest"].map((tech) => (
                <div key={tech} className="card card--row card--open span-3" style={{ textAlign: "center", padding: "var(--s-4)" }}>
                  <span style={{ fontSize: "var(--t-body)", fontWeight: 500 }}>{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Read the code.</h2>
              <p>All three repositories are open source on GitHub.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="https://github.com/StaffPurse" target="_blank" rel="noopener noreferrer">Open GitHub<svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8"/><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg></a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top"><img src="/staffpurse-web/favicon.svg" alt="" width={24} height={24} />StaffPurse</a>
                <p className="footer__lede">Verifiable spend management on Stellar.</p>
              </div>
              <div className="span-2 footer__col"><h3>Product</h3><ul><li><a href="/staffpurse-web/">Dashboard</a></li><li><a href="#architecture">Architecture</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Repos</h3><ul><li><a href="https://github.com/StaffPurse/staffpurse-app" target="_blank" rel="noopener noreferrer">App</a></li><li><a href="https://github.com/StaffPurse/staffpurse-web" target="_blank" rel="noopener noreferrer">Web</a></li><li><a href="https://github.com/StaffPurse/staffpurse-contracts" target="_blank" rel="noopener noreferrer">Contracts</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Legal</h3><ul><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Contact</h3><ul><li><a href="#contact">Contact</a></li></ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 StaffPurse</span>
              <div className="socials" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}