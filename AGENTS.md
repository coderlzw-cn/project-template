<!-- gitnexus:start -->
# GitNexus — Code Intelligence

This project is indexed by GitNexus as **project-template** (487 symbols, 1056 relationships, 41 execution flows).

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

<!-- gitnexus:end -->


## 本项目的 GitNexus 工作约定

本节由项目维护，放在 `gitnexus:start` / `gitnexus:end` 自动生成区域之外；更新索引时保留此节。命令速查见 README.md。

- 分析代码前读取 `gitnexus://repo/project-template/context` 检查索引状态。索引缺失或过期时，在根目录执行 `node .gitnexus/run.cjs analyze --index-only`；runner 缺失时用 `npx gitnexus analyze` 初始化。若需要刷新自动生成的集成上下文，运行普通 `analyze`。
- 理解主题和流程使用 `query`，查看具体符号使用 `context`；修改函数、类、方法前用 `impact` 检查上游调用者和受影响流程。报告 HIGH / CRITICAL 风险及验证安排；UNKNOWN、空结果或截断结果不能视为安全结论，需要补充源码和文本搜索核实。
- MCP 不可用时使用 CLI，例如 `node .gitnexus/run.cjs context useTheme --file src/hooks/useTheme.ts --repo .`、`node .gitnexus/run.cjs impact useTheme --direction upstream --repo .`。如果 MCP 和 CLI 均不可用，明确说明限制及未完成的检查，不得声称已通过图谱验证。
- 修改完成后、提交前运行 MCP `detect_changes({scope: "all"})` 或 CLI `node .gitnexus/run.cjs detect-changes --scope all --repo .`，核对影响范围；partial / truncated 结果必须补查。只有用户授权提交时才执行 Git 提交。
- 对照实际源码验证关系，并根据改动执行适当检查（本项目可用 `pnpm lint`、`pnpm build`）；图谱不能替代类型检查、构建或行为验证。仅修改文档时检查文档差异即可，无需对文档运行符号影响分析。
- 不手工修改 `.gitnexus/` 数据库或自动生成区域中的统计；不提交本地索引。`clean`、`clean --all`、Wiki 发布及全局配置变更不属于常规分析步骤，只在任务明确需要时执行。
