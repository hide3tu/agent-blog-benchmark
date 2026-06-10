# Agent Blog Benchmark Results

Date: 2026-06-10

Fixture: `/Users/hide3tu/projects/agent-blog-benchmark/_template`

All model runs used the same initial fixture copied into separate git repositories.

| Runner | Effort | Test | Build | Wall time | Cost | Changed files | Diff |
|---|---|---:|---:|---:|---:|---:|---:|
| Claude Fable 5 | local xhigh | 7/7 | OK | 139.52s | $1.0522 | 2 | +46/-23 |
| Claude Opus 4.8 | local xhigh | 7/7 | OK | 289.17s | $1.2158 | 2 | +44/-18 |
| Claude Sonnet 4.6 | local xhigh | 7/7 | OK | 274.57s | $0.4745 | 2 | +37/-22 |
| Codex CLI 0.139.0 | gpt-5.5 high | 7/7 | OK | 103.48s | n/a | 2 | +48/-19 |

Notes:

- Fable model usage contained `claude-fable-5` and a small `claude-haiku-4-5-20251001` auxiliary call. No Opus fallback was observed in the run log.
- Opus resolved to `claude-opus-4-8`.
- Sonnet resolved to `claude-sonnet-4-6`.
- Claude Code was run without a `--effort` flag, but the local `~/.claude/settings.json` had `"effortLevel": "xhigh"`. Therefore the Claude runs should be described as using the local xhigh effort setting, not the model default. The result JSON did not expose a resolved per-request effort field.
- Codex used the local config: `model = "gpt-5.5"` and `model_reasoning_effort = "high"`.
- Codex JSONL exposed token usage but not a directly comparable dollar cost in this local run: input 184,869, cached input 145,664, output 4,381, reasoning output 1,566.
- All four runs passed tests and build.
- Fable, Opus, and Sonnet fixed `rss-canonical-regression` as a tech article with a description and added `テスト` to the target article.
- Codex passed tests but reclassified `rss-canonical-regression` from `tool` to `lab` and added `Codex` tags to several articles. This is valid under the tests but weaker semantically for an RSS/canonical tech article.
