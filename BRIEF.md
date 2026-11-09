---
oneLiner: "Free study site for software engineering interviews at big tech"
category: website
status: active
---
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

## Where it stands (2026-11-09)
The live sitemap pages were all pointing their canonical link to the homepage. A local metadata fix now gives each of the 19 sitemap URLs its own canonical and title, including the six company guides. The production build and local rendered-route check pass. The change is committed locally and awaits review before publication.

## What happens next
See BACKLOG.md. First review and publish the pending route metadata fix. Then work on the Next.js 14 to 15 upgrade (audit flags a critical advisory on the 14.x line).
