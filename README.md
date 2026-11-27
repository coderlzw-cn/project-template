# 项目模板

基于 React、TypeScript、Vite、Tailwind CSS 和 Zustand 的前端项目，使用 pnpm 管理依赖。

## GitNexus：代码理解与影响分析

[GitNexus](https://github.com/abhigyanpatwari/GitNexus) 将代码中的符号、调用、依赖和执行流程建立为知识图谱，可通过 CLI、编辑器中的 MCP 工具或网页图谱查看。适合熟悉项目、追踪问题和评估重构影响；分析结果仍需结合源码与测试确认，尤其要留意动态调用和索引过期。

在本项目中，可以让接入 MCP 的编程助手回答：

- `useTheme` 被哪些组件使用？修改它会影响哪里？
- `src/stores/app.ts` 中的状态如何被页面使用？
- 某个函数的上游调用者、下游依赖和相关执行流程是什么？
- 当前 Git diff 可能影响哪些模块？

### 在当前项目中安装与初始化

GitNexus 是开发辅助工具，无需在 React 应用中导入。以下步骤适用于首次接入；已完成 setup 后无需重复配置编辑器。

1. 检查 Node.js：官方要求 22.x 至少为 22.18，或使用 24.11+。

   ```bash
   node --version
   ```

2. 在本仓库根目录运行首次分析。即使项目使用 pnpm，也可以通过 npx 临时运行，无需修改 package.json 或 pnpm-lock.yaml。

   ```bash
   npx gitnexus analyze
   ```

   该命令生成 `.gitnexus/` 索引，并安装 agent skills、注册 Claude Code hooks、写入 `AGENTS.md` / `CLAUDE.md` 上下文。执行后检查 `git diff`，确认生成内容，并确保本地索引目录 `.gitnexus/` 被 `.gitignore` 忽略。新克隆的仓库需要在本机重新建立索引。

   如果只需要索引，不希望生成上述仓库集成文件，可改用：

   ```bash
   npx gitnexus analyze --index-only
   ```

3. 配置需要接入的编辑器（一次性操作，会修改所选编辑器的 MCP 配置）：

   ```bash
   npx gitnexus setup -c cursor,codex
   ```

   按实际使用的编辑器调整列表，完成后重新加载编辑器或 MCP 连接。索引成功与编辑器连接成功是两个独立步骤。

4. 检查索引状态，再在助手中询问上面的项目问题：

   ```bash
   node .gitnexus/run.cjs status
   ```

### 日常使用

首次分析会生成本地 runner，后续可在仓库根目录执行：

```bash
# 代码变更后刷新索引
node .gitnexus/run.cjs analyze

# 持续监听变更并刷新
node .gitnexus/run.cjs analyze --watch

# 检查索引是否过期
node .gitnexus/run.cjs status

# 查看本机已索引的仓库
node .gitnexus/run.cjs list
```

如果 runner 不存在（例如新克隆或清理后），重新执行 `npx gitnexus analyze`。频繁使用时也可全局安装 `npm install -g gitnexus`，之后使用 `gitnexus analyze`、`gitnexus setup` 等命令。

助手常用的 MCP 工具包括 `query`（查找代码和流程）、`context`（符号上下文）、`impact`（修改影响）、`trace`（调用路径）和 `detect_changes`（Git diff 影响）。代码发生较大变化后先刷新索引，再进行分析。

安装失败时优先核对 Node.js 版本；原生依赖问题和最新配置选项参见[官方文档](https://github.com/abhigyanpatwari/GitNexus#quick-start)。以上说明按 2026-11-19 的官方文档核对。

### 命令速查

以下命令均在项目根目录执行。以 GitNexus 1.6.12 为使用基线，升级后以本机 `--help` 为准；runner 自动选择可用运行方式，不代表锁定版本。

| 用途 | 命令 |
| --- | --- |
| 查看全部命令 / 版本 | `node .gitnexus/run.cjs --help` / `node .gitnexus/run.cjs --version` |
| 查看某条命令的参数 | `node .gitnexus/run.cjs analyze --help` |
| 普通分析，更新索引和集成上下文 | `node .gitnexus/run.cjs analyze` |
| 仅更新索引 | `node .gitnexus/run.cjs analyze --index-only` |
| 强制完整重建 | `node .gitnexus/run.cjs analyze --force` |
| 监听源码变化（Ctrl+C 停止） | `node .gitnexus/run.cjs analyze --watch` |
| 启用控制 / 数据依赖分析 | `node .gitnexus/run.cjs analyze --pdg` |
| 启用语义检索所需的 embeddings | `node .gitnexus/run.cjs analyze --embeddings` |
| 检查索引 / 列出仓库 | `node .gitnexus/run.cjs status` / `node .gitnexus/run.cjs list` |
| 搜索主题相关执行流程 | `node .gitnexus/run.cjs query "theme" --repo .` |
| 查看符号的调用者和依赖 | `node .gitnexus/run.cjs context useTheme --file src/hooks/useTheme.ts --repo .` |
| 修改前检查上游影响 | `node .gitnexus/run.cjs impact useTheme --direction upstream --repo .` |
| 查看下游依赖 | `node .gitnexus/run.cjs impact useTheme --direction downstream --repo .` |
| 分析当前工作区改动 | `node .gitnexus/run.cjs detect-changes --scope all --repo .` |
| 比较基准分支的改动 | `node .gitnexus/run.cjs detect-changes --scope compare --base-ref main --repo .` |
| 启动本地网页连接服务 | `node .gitnexus/run.cjs serve` |
| 启动 stdio MCP 服务 | `node .gitnexus/run.cjs mcp` |
| 生成中文 Wiki | `node .gitnexus/run.cjs wiki --provider codex --lang chinese` |
| 删除本仓库索引并注销 | `node .gitnexus/run.cjs clean` |

`main` 请替换为实际基准分支。`--watch` 不与 `--force`、`--index-only`、embedding 等一次性选项混用。`--pdg` 是可选增强，普通调用关系分析无需开启；embeddings 可能下载模型或使用配置的远程服务。Wiki 会调用模型，使用 codex provider 需要本机 CLI 已登录，可能产生用量。

`serve` 用于网页图谱连接；`mcp` 通常由编辑器自动启动，无需额外开终端常驻。`clean` 会删除本地索引，之后需要重新初始化；不要把 `clean --all` 当作日常维护命令，它影响本机所有已索引仓库。

如果 status 显示 stale，先通过相同 runner 重新 analyze，再查 status。即使提交相同，CLI、Node 或依赖运行环境变化也可能让索引过期。不要仅凭提交号相同就忽略提示。

更多命令和参数参见[官方 CLI 源码及帮助定义](https://github.com/abhigyanpatwari/GitNexus/blob/main/gitnexus/src/cli/index.ts)。MCP 中的 `detect_changes` 使用下划线，终端中的 `detect-changes` 使用连字符；其他高级工具先查看本机帮助，不要直接把 MCP 参数照搬为 CLI 参数。
