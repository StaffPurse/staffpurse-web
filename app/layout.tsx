import React from "react";
import Script from "next/script";
import "./globals.css";

export const metadata = {
  title: "StaffPurse — Verifiable Spend Management",
  description: "Every corporate expense committed to a daily Merkle tree and anchored on Stellar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="m-enter" data-type="software" data-radius="soft" data-ground="sand" data-buttons="solid" data-motion suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/staffpurse-web/assets/system.css" />
        <link rel="stylesheet" href="/staffpurse-web/assets/ui/cards.css" />
        <link rel="stylesheet" href="/staffpurse-web/assets/motion/motion.css" />
        <link rel="stylesheet" href="/staffpurse-web/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/staffpurse-web/assets/layout/layout.css" />
        <link rel="stylesheet" href="/staffpurse-web/assets/icons/icon.css" />
        <style>{`:root {
  --p-bg: #f7f9fa; --p-surface: #ecf0f2; --p-ink: #1f3038; --p-muted: #5d6b72;
  --p-accent: #0d7480; --p-accent-ink: #ffffff; --p-action: #0d7480; --p-action-ink: #ffffff;
  --p-inv-bg: #1f3038; --p-inv-surface: #2c3c44; --p-inv-ink: #f7f9fa; --p-inv-muted: #9ea7ab;
  --p-inv-accent: #f7f9fa; --p-inv-accent-ink: #1f3038; --p-inv-action: #f7f9fa; --p-inv-action-ink: #1f3038;
  --font-display: "Manrope", system-ui, sans-serif;
  --font-text: "Manrope", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
  --ly-scale: 0.97;
}`}</style>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)" }} />
      </head>
      <body>
        {children}
        <Script src="/staffpurse-web/assets/backgrounds/backgrounds.js" strategy="afterInteractive" />
        <Script src="/staffpurse-web/assets/system.js" strategy="afterInteractive" type="module" />
        <Script src="/staffpurse-web/assets/motion/motion.js" strategy="afterInteractive" type="module" />
        <Script src="/staffpurse-web/assets/layout/layout.js" strategy="afterInteractive" type="module" />
        <Script src="/staffpurse-web/assets/diagrams/mount.js" strategy="afterInteractive" type="module" />
      </body>
    </html>
  );
}