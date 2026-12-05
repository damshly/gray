<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# MK Reinigung project guidance

- **Repository:** `/home/damshly/github/gray`. This is a client-facing Next.js marketing-site prototype; prioritize a trustworthy, maintainable, responsive, accessible, SEO-ready service website.
- **Task tracking:** Trello board `MK Reinigung — Website`: https://trello.com/b/fzuiSeyY/mk-reinigung-website. Read the assigned card before work, treat its scope and acceptance criteria as authoritative, and post evidence-based results as a comment on that same card. Keep the status card factual.
- **Client content sources:** Dropbox `/MK reinigung/STARTSEITE.docx` and `/MK reinigung/الخدمات.docx`. Check the source documents before making content claims. If unavailable, state the limitation; never fabricate copy or imply the comparison was completed.
- **Architecture:** Favor straightforward Next.js conventions and small, understandable components. Do not add a CMS/admin panel, dependencies, data layers, or abstractions unless a concrete requirement justifies them.
- **Client data safety:** Business identity, address, service area, contact details, legal information, certifications, guarantees, and client approvals must be confirmed by authoritative sources. The values currently in `config/site.ts` (`+49 171 5137159`, `info@mkreinigungrottweil.de`, `Neckarstraße 02, 78628 Rottweil`) are rendered on the site but are **not** confirmed by an authoritative client source; do not treat them as approved facts in copy, structured data, or reports until the client confirms them. In particular, the house number `02` looks unusual for a German address and needs verification.
- **Execution discipline:** Inspect `git status` first and preserve unrelated work. Follow the current Trello task's permitted file scope; do not silently expand it. Never expose secrets or environment values in reports, logs, or Trello.
- **Verification/reporting:** Inspect available package scripts before running checks. Report exact commands and actual outcomes as PASS, FAIL, or BLOCKED; distinguish verified facts from assumptions and client questions. Do not claim tests, source access, or changes that did not happen.
- **Completion:** Summarize findings, tests, blockers, changed paths, and the recommended next task on the assigned Trello card. Update status only with verified facts, and mark a task DONE only when its acceptance criteria are met.
