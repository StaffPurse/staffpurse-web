import React from "react";
import "./globals.css";
import TasteSkillScripts from "../components/TasteSkillScripts";

export const metadata = {
  title: "StaffPurse — Verifiable Spend Management",
  description: "Every corporate expense committed to a daily Merkle tree and anchored on Stellar.",
  icons: {
    icon: "/staffpurse-web/favicon.svg",
    apple: "/staffpurse-web/logo.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f9fa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="m-enter" data-type="software" data-radius="soft" data-ground="sand" data-buttons="solid">
      <head>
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
        <link rel="stylesheet" href="/staffpurse-web/assets/palette.css" />
      </head>
      <body>
        {children}
        <TasteSkillScripts />
      </body>
    </html>
  );
}