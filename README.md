# Sambhav 3.0 Techfest

The React and Vite website for the Sambhav 3.0 college techfest at DY Patil College of Engineering, Akurdi. It lets visitors browse the event catalog, open individual event pages, and view leaderboard, contact, and FAQ information.

## Project layout

| Path | Purpose |
| --- | --- |
| [src/main.jsx](src/main.jsx) | React Router configuration and application entry point |
| [src/components/Events](src/components/Events) | Event catalog |
| [src/components/EventDetails](src/components/EventDetails) | Event detail pages at `/event-details/:id` |
| [src/components/Leaderboard](src/components/Leaderboard) | Leaderboard UI |
| [src/data/leaderboardData.js](src/data/leaderboardData.js) | Bundled leaderboard data |
| [public](public) | Static assets |
| [vercel.json](vercel.json) | SPA rewrite for direct visits to nested routes |

## Run locally

Use Node.js 22.12 or later and npm.

```bash
npm ci
npm run dev
```

Open the address Vite prints. Run `npm run lint` for linting and `npm run build` to generate `dist/`. For a local preview of that build, use `npm run preview`.

## Team

Built by the Sambhav 3.0 techfest team. [Janmejay Singh Rathore](https://github.com/JSR2406) led the technical team.

## Engineering review

| Implementation area | Code or documentation |
| --- | --- |
| Event, leaderboard and navigation UI | [`src`](src) |
| Static assets | [`public`](public) |
| Build and lint scripts | [`package.json`](package.json) |
| Change notes | [`PATCHED_CHANGES.md`](PATCHED_CHANGES.md) |
| Routing configuration | [`vercel.json`](vercel.json) |

Verify event details, navigation, responsive layout and a clean production build before changing the techfest website.

For code review, open a scoped [issue](https://github.com/JSR2406/SAMBHAV3.0/issues) or [pull request](https://github.com/JSR2406/SAMBHAV3.0/pulls) with a reproducible case and the relevant verification result.

## Archive and build-safety boundary

This static site preserves the repository's **9–10 February 2026** event catalog, including historical fees, rules, dates, organizer details and 40 active event records. Registration forms remain in archived source data but are not offered as active destinations. Eight bundled department-score records are shown as an unconfirmed historical snapshot, not final or live standings. Contact details and social links are archival, not verified current. No data submission, payment, backend, live event status or AI service is enabled. External map embeds, font requests and remote texture resources are removed. The optional introduction no longer blocks mobile users or loads automatically; no accessibility certification of that historical video is implied.

Security finding at inspected main commit `4fe662ca5c97b18147dddc04f7a0df28f05df31a`: `postcss.config.cjs` contained obfuscated executable JavaScript appended after the legitimate autoprefixer export. An initial build attempt was blocked after an unexpected request to an unrelated Ethereum RPC service. The reviewed replacement is a minimal static autoprefixer configuration. Do not execute the prior configuration. This is not proof of credential disclosure. The repository owner should review historical commits and CI/build logs, isolate affected prior build environments, review credentials potentially available to those builds, and rotate exposed or potentially compromised credentials as appropriate before any release. No history rewrite is performed.

`npm test` checks the exact reviewed PostCSS config before constructing Vite's local SSR test server, catalog IDs and existing images, historical form URL syntax (no requests to destinations), leaderboard integrity and accessibility markup. `npm run lint` and `npm run build` are local gates. Optional local browser test: use the production preview at 127.0.0.1:4173, install Playwright and its Chromium dependency, and run `python tests/browser_smoke.py` (set CHROMIUM_PATH for system Chrome). Browser test blocks off-origin requests. No live-host testing or traffic load claim; a static archive does not need agent, database or authentication gates. Review browser results and image-heavy mobile payload on a physical phone before publication.
