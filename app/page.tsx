"use client";

import React, { useEffect, useState } from "react";

import { AuditFeed } from "../components/AuditFeed";
import { FAQSection } from "../components/FAQSection";
import { SpendRecordsTable } from "../components/SpendRecordsTable";
import { getExplorerTxUrl } from "../utils/explorer";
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

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setError(
        "This deployment has no Supabase credentials. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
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

  const latest = batches[0];

  return (
    <>
      {/* NAV */}
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top">
            <img src="/staffpurse-web/favicon.svg" alt="" width={24} height={24} />
            StaffPurse
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="#features">Features</a></div>
            <div className="nav__item"><a className="nav__link" href="#how-it-works">How it works</a></div>
            <div className="nav__item"><a className="nav__link" href="#audit">Audit</a></div>
            <div className="nav__item"><a className="nav__link" href="#faq">FAQ</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#audit">Verify a spend</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO - collage layout */}
        <section className="hero hero--split" data-enter="true" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero-split">
              <div className="hero-copy span-5">
                <h1 id="hero-h">Verifiable spend management for teams on Stellar.</h1>
                <p className="t-lead">Every corporate expense is committed to a daily Merkle tree and anchored on the Stellar blockchain. Verify it yourself, without trusting anyone.</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#audit">Verify a spend<svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8"/><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg></a>
                  <a className="btn btn--secondary" href="#how-it-works">How it works</a>
                </div>
                <p className="t-small muted" style={{ marginTop: "var(--s-4)" }}>No invented numbers. Every record is a real transaction on Stellar testnet.</p>
                <dl className="hero-facts">
                  <div><dt>Batches anchored</dt><dd>{batchCount ?? "—"}</dd></div>
                  <div><dt>Latest records</dt><dd>{latest ? latest.total_records : "—"}</dd></div>
                  <div><dt>Network</dt><dd>{NETWORK.toUpperCase()}</dd></div>
                </dl>
              </div>
              <div className="hero-visual span-6 start-7">
                <div className="panel" style={{ display: "flex", height: "100%", flexDirection: "column", justifyContent: "center", padding: "var(--s-6)" }}>
                  <div style={{ background: "var(--p-surface)", borderRadius: "var(--r-md)", padding: "var(--s-5)", marginBottom: "var(--s-4)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--s-3)" }}>
                      <span className="t-label" style={{ color: "var(--p-muted)" }}>Latest batch</span>
                      <span style={{ background: "var(--p-accent)", color: "var(--p-accent-ink)", padding: "2px 8px", borderRadius: "var(--r-sm)", fontSize: "var(--t-small)", fontWeight: 500 }}>Anchored</span>
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--t-small)", color: "var(--p-ink)", wordBreak: "break-all" }}>
                      {latest ? latest.root_hash.slice(0, 32) + "..." : "Loading..."}
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--s-3)" }}>
                    <div style={{ background: "var(--p-surface)", borderRadius: "var(--r-md)", padding: "var(--s-4)" }}>
                      <div className="t-small" style={{ color: "var(--p-muted)" }}>Records</div>
                      <div className="t-h3" style={{ color: "var(--p-ink)" }}>{latest ? latest.total_records : "—"}</div>
                    </div>
                    <div style={{ background: "var(--p-surface)", borderRadius: "var(--r-md)", padding: "var(--s-4)" }}>
                      <div className="t-small" style={{ color: "var(--p-muted)" }}>Date</div>
                      <div className="t-h3" style={{ color: "var(--p-ink)" }}>{latest ? latest.batch_date : "—"}</div>
                    </div>
                  </div>
                  {latest?.stellar_transaction_hash && (
                    <a
                      href={getExplorerTxUrl(latest.stellar_transaction_hash)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary"
                      style={{ marginTop: "var(--s-4)", width: "100%", justifyContent: "center" }}
                    >
                      View on Stellar explorer
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES - 2 screen section */}
        <section className="section g2" id="features" aria-labelledby="features-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="features-h">What it does. <span className="muted">Four things, one system.</span></h2>
              </div>
              <div className="grid">
                <article className="card card--row card--open span-6">
                  <h3>Anchor daily Merkle roots</h3>
                  <p>Every spend record is hashed into a daily Merkle tree. The root is submitted to a Soroban contract on Stellar. Tamper-proof by design.</p>
                  <div className="panel" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--p-surface)" }}>
                    <div style={{ textAlign: "center", padding: "var(--s-4)" }}>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--t-small)", color: "var(--p-muted)", marginBottom: "var(--s-2)" }}>Merkle Root</div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--t-body)", color: "var(--p-accent)", fontWeight: 500 }}>a3f7...9e2b</div>
                    </div>
                  </div>
                </article>
                <article className="card card--row card--open span-6">
                  <h3>Verify any record</h3>
                  <p>Paste a transaction hash. The dashboard recomputes the Merkle proof and checks it against the on-chain root. No trust required.</p>
                  <div className="panel" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--p-surface)" }}>
                    <div style={{ textAlign: "center", padding: "var(--s-4)" }}>
                      <div style={{ fontSize: "var(--t-h3)", color: "var(--p-accent)", fontWeight: 500, marginBottom: "var(--s-2)" }}>Verified</div>
                      <div style={{ fontSize: "var(--t-small)", color: "var(--p-muted)" }}>Proof matches on-chain root</div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="grid">
              <article className="card card--row card--open span-6">
                <h3>Sync from Stellar</h3>
                <p>The sync-stellar function pulls payments from Horizon testnet into the transaction cache. Automated, scheduled, reliable.</p>
                <div className="panel" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--p-surface)" }}>
                  <div style={{ textAlign: "center", padding: "var(--s-4)" }}>
                    <div style={{ fontSize: "var(--t-h3)", color: "var(--p-accent)", fontWeight: 500, marginBottom: "var(--s-2)" }}>Synced</div>
                    <div style={{ fontSize: "var(--t-small)", color: "var(--p-muted)" }}>Payments from Horizon</div>
                  </div>
                </div>
              </article>
              <article className="card card--row card--open span-6">
                <h3>Open source</h3>
                <p>Three repositories. App, web, contracts. All code is public. Read it, fork it, audit it.</p>
                <div className="panel" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--p-surface)" }}>
                  <div style={{ textAlign: "center", padding: "var(--s-4)" }}>
                    <div style={{ fontSize: "var(--t-h3)", color: "var(--p-accent)", fontWeight: 500, marginBottom: "var(--s-2)" }}>3 repos</div>
                    <div style={{ fontSize: "var(--t-small)", color: "var(--p-muted)" }}>App, web, contracts</div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section" id="how-it-works" aria-labelledby="how-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="how-h">How it works. <span className="muted">Five steps, end to end.</span></h2>
            </div>
            <div className="grid" style={{ marginTop: "var(--s-6)" }}>
              {[
                { step: "1", title: "Staff spends", desc: "A staff member sends an XLM payment on Stellar testnet." },
                { step: "2", title: "Sync", desc: "sync-stellar pulls payments from Horizon into the transaction cache." },
                { step: "3", title: "Batch", desc: "anchor-batch hashes records into a Merkle tree." },
                { step: "4", title: "Anchor", desc: "The Merkle root is submitted to a Soroban contract on Stellar." },
                { step: "5", title: "Verify", desc: "The dashboard recomputes the proof and checks against the on-chain root." },
              ].map((item) => (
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

        {/* AUDIT FEED */}
        <section className="section" id="audit" aria-labelledby="audit-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="audit-h">Audit feed. <span className="muted">Newest batches first.</span></h2>
            </div>
            {error && (
              <div style={{ background: "var(--p-surface)", border: "1px solid var(--p-muted)", borderRadius: "var(--r-md)", padding: "var(--s-4)", marginTop: "var(--s-4)", color: "var(--p-ink)" }}>
                {error}
              </div>
            )}
            <div style={{ marginTop: "var(--s-6)" }}>
              <AuditFeed batches={batches} />
            </div>
            <div style={{ marginTop: "var(--s-6)" }}>
              <SpendRecordsTable />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="faq-h">Questions. <span className="muted">The ones people ask.</span></h2>
            </div>
            <div style={{ marginTop: "var(--s-6)" }}>
              <FAQSection />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Verify a spend.</h2>
              <p>Paste a transaction hash and check it against the on-chain Merkle root.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="#audit">Verify a spend<svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8"/><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg></a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top"><img src="/staffpurse-web/favicon.svg" alt="" width={24} height={24} />StaffPurse</a>
                <p className="footer__lede">Verifiable spend management on Stellar.</p>
              </div>
              <div className="span-2 footer__col"><h3>Product</h3><ul><li><a href="#features">Features</a></li><li><a href="#how-it-works">How it works</a></li><li><a href="#audit">Audit</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Resources</h3><ul><li><a href="/staffpurse-web/docs">Docs</a></li><li><a href="https://github.com/StaffPurse" target="_blank" rel="noopener noreferrer">GitHub</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Legal</h3><ul><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Contact</h3><ul><li><a href="#contact">Contact</a></li></ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 StaffPurse</span>
              <div className="socials" />
              <a className="credits" href="#">Photographs via StaffPurse</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}