import React from "react";
import "./globals.css";

export const metadata = {
  title: "StaffPurse — Verifiable Spend Management",
  description: "Every corporate expense committed to a daily Merkle tree and anchored on Stellar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neo-black text-neo-white">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-neo-black/90 backdrop-blur-md border-b-4 border-neo-yellow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-neo-yellow border-3 border-neo-black flex items-center justify-center text-neo-black font-display text-lg shadow-neo-sm group-hover:shadow-neo group-hover:-translate-y-0.5 transition-all">
                S
              </div>
              <span className="font-display text-xl tracking-tight text-neo-yellow">
                STAFFPURSE
              </span>
            </a>
            <nav className="flex items-center gap-2">
              <a
                href="/docs"
                className="px-4 py-2 text-sm font-bold uppercase tracking-wider border-2 border-neo-yellow text-neo-yellow hover:bg-neo-yellow hover:text-neo-black transition-colors"
              >
                Docs
              </a>
              <a
                href="https://github.com/StaffPurse"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-bold uppercase tracking-wider bg-neo-pink text-neo-black border-2 border-neo-black shadow-neo-sm hover:shadow-neo hover:-translate-y-0.5 transition-all"
              >
                GitHub ↗
              </a>
            </nav>
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}