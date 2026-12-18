<!-- gitnexus:start -->
# GitNexus — Code Intelligence

This project is indexed by GitNexus as **project-template** (660 symbols, 1372 relationships, 54 execution flows).

> Index stale? Run `node .gitnexus/run.cjs analyze --index-only` from the project root — it auto-selects an available runner. No `.gitnexus/run.cjs` yet? Bootstrap with `npx`, `bunx`, or `pnpm dlx` — e.g. `bunx gitnexus@latest analyze` (npm 11 npx crash; #1939).

## Always Do

- **MUST run impact before editing.** Use `impact({target: "symbolName", direction: "upstream"})` or `node .gitnexus/run.cjs impact "symbolName" --direction upstream --repo .`; report callers, processes, and risk. Never substitute grep for graph analysis.
- **MUST analyze graph changes before committing.** Use `detect_changes({scope: "all"})` (MCP) or `node .gitnexus/run.cjs detect-changes --scope all --repo .` (CLI fallback). `partial: true` or `truncated: true` is not a clean check — a zero means unseen, not unaffected; re-run it. For regression review: `detect_changes({scope: "compare", base_ref: "main"})` or `node .gitnexus/run.cjs detect-changes --scope compare --base-ref "main" --repo .`.
- MUST warn on HIGH/CRITICAL `risk` pre-edit; never use `riskSharedAxes` to waive a HIGH/CRITICAL `risk` warning. Compare File/symbol: MCP File omits axes; Graph-RAG expands File.
- **MUST treat `risk: UNKNOWN` as unresolved, not as low.** An empty caller set is not evidence the symbol is unused — it can also mean the callers are not resolvable by the index (plain-object property access, dynamic dispatch, cross-language calls). `impact` pairs `UNKNOWN` with a `riskNote` saying so. Confirm with a text search before treating the symbol as safe to change or delete; do not proceed on the strength of a zero.
- **MUST use `query({search_query: "concept"})` for concepts/flows, `context({name: "symbolName"})` for a named symbol, or `impact` for blast radius, on read-only callers, dependencies, imports, or execution flow.** Graph first; text search only for empty/`UNKNOWN`/literals.
- For security review, `explain({target: "fileOrSymbol"})` lists taint findings (source→sink flows; needs `analyze --pdg`).

## Never Do

- NEVER edit a function, class, or method before MCP/CLI impact analysis.
- NEVER ignore HIGH or CRITICAL risk warnings from impact analysis, and never read `UNKNOWN` as an all-clear — it means the walk could not answer, which is the one verdict that requires confirming by other means.
- NEVER rename symbols with find-and-replace — use `rename` which understands the call graph.
- NEVER commit before MCP/CLI graph change analysis.

## Resources

| Resource | Use for |
| --- | --- |
| `gitnexus://repo/project-template/context` | Codebase overview, check index freshness |
| `gitnexus://repo/project-template/clusters` | All functional areas |
| `gitnexus://repo/project-template/processes` | All execution flows |
| `gitnexus://repo/project-template/process/{name}` | Step-by-step execution trace |

## CLI

| Task | Read this skill file |
| --- | --- |
| Understand architecture / "How does X work?" | `.claude/skills/gitnexus-exploring/SKILL.md` |
| Blast radius / "What breaks if I change X?" | `.claude/skills/gitnexus-impact-analysis/SKILL.md` |
| Trace bugs / "Why is X failing?" | `.claude/skills/gitnexus-debugging/SKILL.md` |
| Rename / extract / split / refactor | `.claude/skills/gitnexus-refactoring/SKILL.md` |
| Tools, resources, schema reference | `.claude/skills/gitnexus-guide/SKILL.md` |
| Index, status, clean, wiki CLI commands | `.claude/skills/gitnexus-cli/SKILL.md` |
| Work in the Cluster_23 area (19 symbols) | `.claude/skills/gitnexus-area-cluster-23/SKILL.md` |
| Work in the Cluster_20 area (17 symbols) | `.claude/skills/gitnexus-area-cluster-20/SKILL.md` |
| Work in the Hooks area (16 symbols) | `.claude/skills/gitnexus-area-hooks/SKILL.md` |
| Work in the Cluster_16 area (9 symbols) | `.claude/skills/gitnexus-area-cluster-16/SKILL.md` |
| Work in the Cluster_0 area (8 symbols) | `.claude/skills/gitnexus-area-cluster-0/SKILL.md` |
| Work in the Cluster_17 area (8 symbols) | `.claude/skills/gitnexus-area-cluster-17/SKILL.md` |
| Work in the Stores area (8 symbols) | `.claude/skills/gitnexus-area-stores/SKILL.md` |
| Work in the Config area (4 symbols) | `.claude/skills/gitnexus-area-config/SKILL.md` |
| Work in the I18n area (4 symbols) | `.claude/skills/gitnexus-area-i18n/SKILL.md` |
| Work in the Cluster_21 area (4 symbols) | `.claude/skills/gitnexus-area-cluster-21/SKILL.md` |
| Work in the Cluster_22 area (4 symbols) | `.claude/skills/gitnexus-area-cluster-22/SKILL.md` |
| Work in the Cluster_19 area (3 symbols) | `.claude/skills/gitnexus-area-cluster-19/SKILL.md` |

<!-- gitnexus:end -->
