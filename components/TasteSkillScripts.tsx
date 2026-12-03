"use client";

import React, { useEffect } from "react";

export default function TasteSkillScripts() {
  useEffect(() => {
    const scripts = [
      "/staffpurse-web/assets/backgrounds/backgrounds.js",
      "/staffpurse-web/assets/system.js",
      "/staffpurse-web/assets/motion/motion.js",
      "/staffpurse-web/assets/layout/layout.js",
      "/staffpurse-web/assets/diagrams/mount.js",
    ];

    scripts.forEach((src) => {
      const script = document.createElement("script");
      if (src.includes("backgrounds.js")) {
        // regular script, no type attribute
      } else {
        script.type = "module";
      }
      script.src = src;
      document.body.appendChild(script);
    });
  }, []);

  return null;
}