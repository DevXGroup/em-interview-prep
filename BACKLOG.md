---
project: em-interview-prep
name: Interview Prep
status: live
updated: 2026-12-18
health: active
todos:
  - id: oss-launch
    priority: P1
    title: "Open-source launch: social preview image, good-first-issue tickets, awesome-list PRs, Show HN"
    why: "2026-12-07 repo polish done; traction needs the steps in powerkit/docs/OPEN-SOURCE-PLAN.md. Public posts need Max's yes."
    owner: claude
  - id: concepts-deep-dive-track
    priority: P2
    title: "Concepts deep-dive track (caching, consistency/CAP, queues, indexing, concurrency, networking) framed as interview questions"
    why: "Rename to SWE Interview Prep broadened the pitch to software engineers; content is still EM-heavy and needs a track that covers core CS/systems concepts the way interviewers actually ask about them."
    owner: claude
  - id: hooks-sync-external-store
    priority: P3
    title: "Move post-mount localStorage/matchMedia reads to useSyncExternalStore and restore react-hooks/set-state-in-effect to error"
    why: "D-011 keeps the rule at warn for 7 hydration-safe effects (ThemeProvider, roadmap, ScoreSheet, DebriefWorkbench, coding, SearchModal). Clearing them lets the rule guard new code."
    owner: claude
  - id: script-csp
    priority: P3
    title: "Add a script/style CSP (Report-Only first) on top of the framing-only CSP"
    why: "2026-12-18 header fix ships frame-ancestors/object-src/base-uri only. A full CSP needs a check of Vercel Analytics and Next inline scripts first."
    owner: claude
  - id: roadmap-in-store
    priority: P3
    title: "Consider folding roadmap task ticks into the progress store"
    why: "Roadmap ticks live in their own localStorage key by design (DECISIONS D-004). Revisit only if readers ask for one reset button."
    owner: claude
completed:
  - id: serve-security-headers
    done: 2026-12-18
    outcome: "Headers moved from vercel.json to next.config.js headers(); vercel.json headers were skipped on the prerendered home page. Adds Permissions-Policy, framing-only CSP, ACAO pinned to the site. Local prod server and live curl -I checked. Audit: powerkit/docs/audits/2026-12-18-public-endpoint-abuse-audit.md."
    docs: BRIEF.md
  - id: next-15-upgrade
    done: 2026-12-07
    outcome: "Went straight to Next.js 16.4.6 + React 19.2.8 + eslint-config-next 16.4.6 (ESLint 9 flat config). npm audit 1 critical + 2 high -> 0. Build, lint (0 errors) and a prod-server smoke of 8 routes + OG image pass. Company page uses use(params) and 404s on unknown slugs. Stray .claude/worktrees copy and tsbuildinfo untracked."
    docs: docs/DECISIONS.md
  - id: self-host-fonts
    done: 2026-11-28
    outcome: "EM1: fonts self-hosted via next/font/local (same families, weights, variables); OG image reads local woff files. Build passes with Google font hosts blocked."
    docs: docs/DECISIONS.md
  - id: reconcile-dirty-file
    done: 2026-09-12
    outcome: "No dirty file remained; tree was clean at the start of the design pass."
    docs: docs/DECISIONS.md
  - id: dependency-refresh
    done: 2026-09-12
    outcome: "Removed seven unused packages (d3, recharts, prismjs, react-syntax-highlighter, four Radix primitives). Next upgrade split out as next-15-upgrade."
    docs: docs/DECISIONS.md
  - id: design-content-pass
    done: 2026-09-12
    outcome: "Evening Desk applied to every route; coverage tracking wired; diagrams, timelines, compensation, tiers, AI refresh, new pages; Amazon content limited to public sources."
    docs: docs/DECISIONS.md
shipped_recently:
  - "2026-09-12 full design and content pass (see BRIEF.md)."
---

# Interview Prep backlog

Machine-readable state is the front matter above; the dashboard reads that.

## Where things stand

Live at `interviewprep.devxgroup.io`. The 2026-09-12 pass touched every route; BRIEF.md carries the summary and docs/DECISIONS.md the deliberate choices. The Next.js major upgrade shipped 2026-12-07 (Next 16.4, React 19.2, audit clean); the open engineering item left is the low-priority hooks cleanup behind D-011.
