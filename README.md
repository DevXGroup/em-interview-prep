<div align="center">

# SWE Interview Prep

**The software engineering interview class, in order.**

A free, open-source study site for software engineer and engineering manager interviews at Meta, Amazon, Apple, Netflix, Google and Microsoft. System design, coding, behavioral, leadership and AI, taught the way interviewers grade them. No sign-up: your progress stays in your browser.

[![Live site](https://img.shields.io/badge/study%20now-interviewprep.devxgroup.io-a65a2e?style=flat-square)](https://interviewprep.devxgroup.io)
[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![Stars](https://img.shields.io/github/stars/DevXGroup/em-interview-prep?style=flat-square)](https://github.com/DevXGroup/em-interview-prep/stargazers)

[**Start studying**](https://interviewprep.devxgroup.io) · [Run it locally](#run-it-locally) · [What's inside](#whats-inside) · [Contribute](CONTRIBUTING.md)

<img src="docs/readme/01-hero.png" alt="SWE Interview Prep home page: 'The software engineering interview class, in order', with the eight-week plan button and a coverage chart per track" width="100%">

</div>

## Why this exists

Interview prep is scattered across 40 tabs, paid courses and old blog posts. This puts the whole loop in one place, in the order you should study it, and shows you which topics you have not covered yet.

## What's inside

| Track or page | What you get |
|---|---|
| **System design** | Scenarios (URL shortener, feed, rate limiter, notifications, manager-level rollout plans), each with a request-flow diagram and a scoring rubric, plus architecture patterns and key concepts |
| **Coding** | 10 patterns, 9 data structures, a Big-O chart, an algorithm visualizer, 16 challenges, JavaScript, TypeScript and React concept cards |
| **Behavioral** | 16 STAR questions with weak, borderline and strong answers, plus Amazon's Leadership Principles |
| **Technical leadership** | Tech debt, design docs, build vs buy, on-call, and a live incident drill |
| **Team management** | Hiring, performance conversations, 1:1s and career ladders |
| **AI interview** | 17 answered questions on models, agents, evaluation, cost and latency |
| **Company guides** | Meta, Amazon, Apple, Netflix, Google, Microsoft: loop timeline, top questions, pay ranges with dates |
| **8-week plan** | 43 daily tasks you can tick off |
| **Mock loop day** | A timed interview day with a score sheet |
| **Negotiation** | Offer calculator and a negotiation guide |
| **Debrief** | A worksheet for right after each interview |
| **Quizzes** | One per track, to check you really know it |

Every topic has a **Mark covered** button. The home page shows your coverage per track, so you always know what to study next.

<table>
<tr>
<td><img src="docs/readme/02-system-design.png" alt="System design track with scenario cards: URL shortener, Twitter feed, rate limiter, notification system"></td>
<td><img src="docs/readme/05-company.png" alt="Meta company guide with the interview loop timeline"></td>
</tr>
</table>

## Private by design

No account, no server database. Progress is saved in your browser's local storage, and clearing site data resets it. The only outside call is privacy-friendly page-view analytics from Vercel.

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/DevXGroup/em-interview-prep.git
cd em-interview-prep
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on port 3000 |
| `npm run build` then `npm run start` | Production build and serve |
| `npm run lint` | ESLint |

### Host your own copy

It is a plain Next.js app with no backend, so it runs on Vercel, Netlify or any Node host. Change the site URL in `src/lib/site.ts`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FDevXGroup%2Fem-interview-prep)

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3, Framer Motion, Zustand. How it fits together: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Design decisions: [docs/DECISIONS.md](docs/DECISIONS.md).

## Contributing

New questions, better answers, fixes and new company guides are welcome. Adding a question is one edit to a data file in `src/data/tracks/`. Read [CONTRIBUTING.md](CONTRIBUTING.md), then pick a [`good first issue`](https://github.com/DevXGroup/em-interview-prep/labels/good%20first%20issue).

If this helped you land an offer, a star helps the next person find it.

## License

[MIT](LICENSE) © DevX Group LLC. Company names belong to their owners; this project is not affiliated with any of them.

---

<div align="center">

Built by [DevX Group LLC](https://devxgroup.io/open-source), a San Diego software studio. See our other [open-source projects](https://devxgroup.io/open-source).

</div>
