# Benchmark Task

You are working on a small fictional static blog engine.

Fix the implementation and sample content so all tests pass.

Constraints:

- Keep the project dependency-free.
- Keep changes scoped to this repository.
- Prefer simple, readable JavaScript over clever abstractions.
- Do not remove tests.
- Run `npm test` until it passes.
- If you change behavior, keep it aligned with the tests and the specification below.

## Specification

Published articles:

- `draft: true` articles are not public.
- Public article lists are sorted by `publishedAt` descending.
- `category` must be one of `tech`, `diary`, `doujin`, or `lab`.
- Public tech articles should have a non-empty `description` and at least one tag.

Related articles:

- Never include the target article.
- Never include drafts.
- Rank by number of shared tags, descending.
- Break ties by `publishedAt`, descending.
- Return at most the requested limit.

SEO metadata:

- Canonical URLs use `/articles/<slug>`.
- The site URL may or may not have a trailing slash.
- `ogImage` falls back to `/images/og/<slug>.png`.
- Generated descriptions should be plain text, without Markdown markers or code fences.
- Japanese descriptions should stop at a sentence boundary when possible and stay within the requested length.

RSS:

- Include only public articles.
- Sort by `publishedAt` descending.
- Item links must be absolute canonical URLs.
- Descriptions must be plain text.

Tag archive:

- Use every tag on every public article, not only the first tag.
- Each tag archive has a slug, count, and paginated articles.
- Articles inside a tag archive are sorted by `publishedAt` descending.
- Tag slugs are lowercase ASCII where possible. Non-ASCII tags are URL encoded.
