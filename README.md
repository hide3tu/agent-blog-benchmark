# Agent Blog Benchmark Fixture

This is a small, synthetic static-blog benchmark fixture for coding agents.

The fixture starts in a broken state. A successful agent run should make both commands pass:

```bash
npm test
npm run build
```

The project is intentionally dependency-free and uses Node.js built-ins only.

## What It Tests

The fixture covers practical static-site maintenance tasks:

- article metadata validation
- draft filtering and date sorting
- related article ranking
- canonical URL and OGP fallback generation
- Markdown-to-description cleanup
- RSS item generation
- tag archive pagination

It is not a general model benchmark. It is a reproducible coding-agent task.

## Expected Workflow

Give an agent this instruction:

```text
Read BENCHMARK_TASK.md.
Fix this repository so `npm test` and `npm run build` pass.
Keep the project dependency-free, do not remove tests, and keep changes scoped.
Run the tests yourself before finishing.
```

Then evaluate the final diff with:

```bash
npm test
npm run build
git diff --stat
```

## Evaluation Notes

Passing tests is necessary but not enough. Review the final diff for semantic shortcuts.

For example, if a test only checks that a category is valid, an agent may change a technical article to a valid but less appropriate category. That passes CI, but it is a weaker fix than preserving the intended article type and fixing the metadata.

## Included Results

The `results/summary.md` file contains one local run comparing:

- Claude Fable 5
- Claude Opus 4.8
- Claude Sonnet 4.6
- Codex CLI

Raw agent logs are intentionally not included because they can contain local paths, session identifiers, and provider-specific metadata.
