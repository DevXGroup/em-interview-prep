# Test Ledger

| Date | Change | Check | Result |
|---|---|---|---|
| 2026-11-09 | Per-route canonical and title metadata | `npm run build` on Next.js 14.2.35 | PASS. Type checking, linting, and static generation completed. |
| 2026-11-09 | Per-route canonical and title metadata | Started the production build locally and fetched every URL from `/sitemap.xml` | PASS. All 19 routes returned 200, each canonical matched its URL, and all 19 titles were unique. Root remained indexable; child routes stayed `index, follow`. |

These checks cover local output only. No deployment or production change was made.
