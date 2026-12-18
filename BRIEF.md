# SWE Interview Prep

Live: https://interviewprep.devxgroup.io · Repo: DevXGroup/em-interview-prep · Owner: Max Sheikhizadeh

## What it is
A free, open-source study tool for software engineering interview loops at Meta, Amazon, Apple, Netflix, Google and Microsoft, built for engineers and engineering managers. Six tracks (behavioral, system design, coding, technical leadership, team management, AI), an eight-week plan, per-company guides, quizzes, and three "around the loop" pages (mock loop day, negotiation, debrief). Progress lives in the reader's browser; nothing to sign up for.

## 2026-09-22: Renamed to SWE Interview Prep
Product renamed from "EM Interview Mastery" to "Loop Ready" and then, the same day, to "SWE Interview Prep" because "Loop Ready" did not say what the product is to a stranger. Hero broadened from an EM-only pitch to a software engineering interview class for engineers and EMs. Content is still EM-heavy; see BACKLOG for the Concepts deep-dive track that broadens coverage.

## Who it is for
Working engineers and tech leads, usually studying in the evening on a laptop, in 20 to 60 minute sessions. The job: find the weakest topic, drill it, and know how much of the material is actually covered.

## Why it exists and how it makes money
A DevX Group portfolio piece and a goodwill asset for the engineering community. No revenue; a Buy Me a Coffee link is the only ask. It earns its keep as proof of craft on devxgroup.io.

## Where it stands (2026-09-12)
Full design and content pass shipped: Evening Desk design system applied to every route, dead progress tracking replaced with per-item "Mark covered" controls feeding the home coverage chart, request-flow diagrams per system design scenario, loop timelines per company, verified compensation data (levels.fyi medians, dated), 16 behavioral questions with weak/borderline/strong tiers, 17 AI questions current to 2026 models, manager-level system design scenario with rubric, live incident stepper, headcount and planning exercises, negotiation guide with offer calculator, mock loop day with timer and score sheet, debrief workbench. Amazon content limited to what Amazon publishes (docs/DECISIONS.md D-008). Search index derived from the data modules.

## Where it stands (2026-11-28)
Fonts are self-hosted (`src/app/fonts/`, `next/font/local`), so a Google Fonts outage can no longer fail a production build (EM1, DECISIONS D-007).

## Where it stands (2026-12-07)
Upgraded to Next.js 16.4.6 and React 19.2.8 (from 14.2.35 / 18). `npm audit` went from 1 critical and 2 high to 0. Lint moved from `next lint` to the ESLint 9 CLI with a flat config (`eslint.config.mjs`). The company page reads its async `params` with `use()` and now returns a 404 for an unknown company instead of crashing. Repo cleaned for public promotion: the stray `.claude/worktrees/` copy and `tsconfig.tsbuildinfo` are no longer tracked; `.env*`, `.vercel` and `.claude/worktrees/` are ignored.

## Where it stands (2026-12-07)
Open-source polish: MIT LICENSE file (GitHub detects it), README rewritten for first-time visitors with screenshots, quickstart and Deploy with Vercel; maintainer notes moved to docs/ARCHITECTURE.md; CONTRIBUTING (content rules incl. public sources only), SECURITY, issue and PR templates; CI workflow (lint + build) on every PR. System design header now counts scenarios from data. Launch steps: powerkit/docs/OPEN-SOURCE-PLAN.md.

## Where it stands (2026-12-18)
Security headers moved from `vercel.json` to `next.config.js` `headers()`: Vercel was not applying the `vercel.json` block to the prerendered home page (live `curl -I` showed HSTS only, while 404s and `/robots.txt` had them). The site now sends nosniff, `X-Frame-Options: DENY`, a referrer policy, a Permissions-Policy, a framing-only CSP, and pins `Access-Control-Allow-Origin` to the site instead of Vercel's default `*`.

## What happens next
See BACKLOG.md. Top item: the Concepts deep-dive track.
