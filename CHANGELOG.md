# Changelog

All notable changes to `staffpurse-web` are documented here.
This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `LICENSE` (MIT), `CODE_OF_CONDUCT.md` and this changelog, matching the
  license already declared in the README badge.

## [0.1.0] - 2026-09-15

First public release of the verification dashboard.

### Added

- Next.js 14 dashboard with a statically exported build served from GitHub Pages
  under the `/staffpurse-web` base path.
- `useDailyRoot` hook that reads the anchored root for a batch date from the
  StaffPurse Soroban contract on testnet, caching results per date.
- Spend records table with search and batch-date selection.
- `docs/` site (Nextra) and an FAQ section.
- CI workflow running `next lint` and `next build`.
