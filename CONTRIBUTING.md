# Contributing to SWE Interview Prep

Thanks for helping people get through their interviews. Small, focused pull requests get merged fastest.

## Set up

```bash
git clone https://github.com/DevXGroup/em-interview-prep.git
cd em-interview-prep
npm install
npm run dev
```

## Add a question or topic

1. Open the track's file in `src/data/tracks/` (for example `behavioral.ts`, `system-design.ts`, `team.ts`).
2. Add your item with a new, unique `id`.
3. That's it: the coverage chart, the Mark covered button and search pick it up automatically.

Quizzes live in `src/data/quizzes/`, company guides in `src/data/companies.ts`. How the pieces fit: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Content rules

- **Public sources only.** Company facts must come from the company's own public pages (careers site, official blog) or a dated public source such as levels.fyi. Link the source in a code comment. Never post anything from an NDA, internal tool or private interview.
- **Amazon content** is limited to what Amazon publishes: amazon.jobs, aboutamazon.com and the public Leadership Principles.
- **Date your numbers.** Pay data and counts get the month and year they were checked.
- **Write like an interviewer.** Specific, calm, no hype, no em-dashes. Show what a strong answer sounds like.

## Before you open a pull request

```bash
npm run lint
npm run build
```

Then open the page you changed in the browser, in light and dark mode.

Commit messages use `type(scope): subject`, for example `feat(behavioral): add conflict-with-peer question`.

## Conduct

Be kind and specific. Harassment or personal attacks get you removed from the project. Report problems to support@devxgroup.io.
