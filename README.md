# React 项目模板

基于 React 19、TypeScript 7、Vite 8、Tailwind CSS 4 和 React Router 8。模板包含开发代理、按页加载、双语、主题切换、生产构建、测试和部署示例。首页、配色、排版、按钮页均使用本地数据，无需启动后端。

## 快速开始

推荐 Node.js 26 和 pnpm 12.28.0。完整版本范围见 [package.json](package.json) 的 `engines` 和 `packageManager`。仓库默认使用 npmmirror，使用内部镜像时修改 [.npmrc](.npmrc)。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

访问 [http://localhost:5173](http://localhost:5173)。开发服务器使用 HTTP，实际端口以终端为准。DM Sans 和 Instrument Serif 字体随站点发布，授权文件保存在 `public/licenses/`。

### 复制模板后先改什么

1. 修改 `package.json` 的名称、[.env](.env) 的站点标题及 `public/favicon.svg`。
2. 参照 [.env.example](.env.example) 设置部署目录和接口地址。本机覆盖写入 `.env.development.local`，不要提交该文件。
3. 在 [src/router/pages.ts](src/router/pages.ts) 删除不需要的示例条目，再移除对应页面、路径常量、翻译和浏览器用例。更换首页文件时同步更新 [体积检查](scripts/check-size.mjs) 和 Vite 的 `warmup.clientFiles`。
4. 运行 `pnpm check` 和 `pnpm run ci`，按需启用 Git 钩子和容器部署。

## 命令速查

以下命令均在仓库根目录执行。

| 命令                                      | 用途                                                   |
| ----------------------------------------- | ------------------------------------------------------ |
| `pnpm dev`                                | 开发服务器、热更新、组件定位及首屏模块预热             |
| `pnpm dev:inspect`                        | 额外启用插件检查器，访问 `/__inspect/`                 |
| `pnpm typecheck` / `pnpm typecheck:watch` | 检查应用、配置和测试类型，后者持续监听                 |
| `pnpm lint` / `pnpm lint:fix`             | Oxlint 检查及自动修复                                  |
| `pnpm fmt:check` / `pnpm fmt`             | Oxfmt 检查及全项目格式化                               |
| `pnpm staged`                             | 修复和格式化 Git 暂存文件，会更新暂存区                |
| `pnpm deps:check`                         | 用 Knip 检查依赖声明及引用，显式入口见 `knip.json`     |
| `pnpm check`                              | 格式、Lint、类型和单元测试，不打包                     |
| `pnpm test` / `pnpm test:run`             | 本地交互测试或单次执行 Vitest                          |
| `pnpm test:coverage`                      | 生成配置及工具函数的覆盖率报告 `coverage/index.html`   |
| `pnpm build`                              | 类型检查通过后生成生产产物 `dist/`                     |
| `pnpm build:analyze`                      | 在生产构建基础上生成根目录 `stats.html`                |
| `pnpm size`                               | 检查现有产物的首页 JS 和 CSS 体积                      |
| `pnpm preview`                            | 本地预览已有产物，源码变更后需再次构建                 |
| `pnpm test:e2e` / `pnpm test:e2e:ui`      | 用 Playwright 验证已有产物，后者打开交互界面           |
| `pnpm run ci`                             | 格式、Lint、依赖、单测覆盖率、类型、生产构建和体积检查 |

`dev:inspect` 和 `build:analyze` 通过脚本名选择额外插件。直接执行 `vite` 或 `vite build` 时保持普通模式。

## Turborepo 任务与缓存

项目采用 [Turborepo 单包模式](https://turborepo.dev/docs/guides/single-package-workspaces)，无需全局安装。任务定义见 [turbo.jsonc](turbo.jsonc)，入口命令和内部任务分开命名，避免重复调用自身。

| 命令                           | 执行方式                                           |
| ------------------------------ | -------------------------------------------------- |
| `pnpm turbo:dev`               | 同时运行开发服务和 TypeScript 监听，按 Ctrl+C 结束 |
| `pnpm check`                   | 并行检查格式、Lint、类型和单元测试                 |
| `pnpm build`                   | 类型检查通过后清理旧 dist，再构建或恢复缓存        |
| `pnpm build:size`              | 在构建后检查体积，复用构建和清单                   |
| `pnpm run ci`                  | 并行执行质量检查、覆盖率和带体积检查的构建         |
| `pnpm exec turbo run test:e2e` | 先准备构建产物，再实际运行浏览器测试               |

直接运行 `pnpm dev` 可继续向 Vite 传参。直接运行 `pnpm test:e2e` 使用已有产物。分析报告由 `pnpm build:analyze` 单独生成，不与其他构建同时执行。

默认使用本地 `.turbo/` 缓存。构建哈希包含项目文件、`.env*.local`、`VITE_*`、`BUILD_*` 和 `NODE_ENV`。新增影响产物的环境变量时，在任务的 `env` 中同步声明。为防止切换部署路径或压缩算法时混入旧文件，`build:clean` 每次执行，不计入缓存命中。

```sh
# 查看任务依赖和缓存计划，不实际运行
pnpm exec turbo run size --dry

# 忽略已有缓存并重新执行构建
pnpm exec turbo run build:app --force
```

## 环境变量与代理

[config/env.ts](config/env.ts) 在启动和构建时校验配置。公共值放在 `.env`，开发和生产覆盖分别放在 `.env.development` 和 `.env.production`。修改后重启开发服务或重新构建。所有 `VITE_*` 值均可能进入客户端，请勿写入密钥。

| 变量                | 默认值                    | 说明                                            |
| ------------------- | ------------------------- | ----------------------------------------------- |
| `VITE_APP_TITLE`    | `vite-demo`               | HTML 初始标题和各页标题后缀                     |
| `VITE_BASE_PATH`    | `/`                       | 前端部署目录，例如 `/demo/`，同时用于资源和路由 |
| `VITE_API_BASE_URL` | `/api/v1`                 | Axios 完整基础地址，可使用独立 HTTP(S) 域名     |
| `VITE_PROXY_TARGET` | `https://api.example.com` | 开发代理示例地址，设为空时关闭代理              |
| `BUILD_COMPRESSION` | `gzip`                    | 支持 `none`、`gzip`、`brotli`、`both`           |
| `BUILD_SOURCEMAP`   | `false`                   | 支持 `false`、`true` 和 `hidden`                |

本机联调可以在 `.env.development.local` 写入：

```dotenv
VITE_PROXY_TARGET=http://localhost:8080
```

[请求示例](src/api/request.ts) 默认将 `/users` 发送到 `/api/v1/users`，开发代理去掉 `/api` 后转发到 `http://localhost:8080/v1/users`。部署在子目录时 API 仍从站点根路径开始。独立域名会绕过本地代理，需后端支持跨域。业务响应结构、认证和错误提示请按实际接口约定调整。

## 页面与主题

在 [路径常量](src/constants/routes.ts) 中添加 `ABOUT: '/about'`，创建默认导出组件的 `src/pages/about/index.tsx`，在中英文 `common.ts` 的 `showcase` 下添加 `about`，最后将以下条目加入 `src/router/pages.ts` 的数组。

```ts
{ path: ROUTES.ABOUT, label: 'about', load: () => import('@/pages/about') },
```

导航、标题、悬停与键盘聚焦预加载都读取此表。路由模块、首次直达页面和站内跳转共用 `PageLoading`。短暂加载时延迟显示，资源失效时提供手动刷新和返回首页，避免连续自动刷新。

[src/stores/app.ts](src/stores/app.ts) 统一管理主题和语言。页面仍使用 `useTheme()`、`useLanguage()`，非 React 场景可使用 `appStoreApi.getState()`。默认主题跟随系统，语言跟随浏览器。调用 `reset()` 恢复这两项默认设置。

偏好保存在 `app-store` 并在标签页间同步。首次读取兼容旧的 `app-theme` 和 `demo::language`，修改偏好时写入新记录。`index.html` 在首屏绘制前恢复主题，修改存储键时需要同步更新 HTML。如部署环境限制内联脚本，需为初始化脚本配置相应的 CSP 哈希或改成同源外部脚本。

## 打包与体积预算

[vite.config.ts](vite.config.ts) 仅在构建阶段启用 React Compiler、图片优化和预压缩。静态资源带内容哈希，React 运行时独立缓存。压缩保留原文件，对至少 1 KiB 的构建文本资源生成对应副本。服务器需根据客户端支持情况返回正确的编码。

`pnpm size` 使用 `.cache/build/manifest.json`，递归统计入口、路由模块、首页及其静态 JS 和 CSS 依赖。按文件 gzip 后去重求和，默认上限为 **180 KiB**。此值不包含字体、图片及其他异步页面。调整预算前可用 `pnpm build:analyze` 查看组成。

以下为 macOS/Linux 下的子目录和双压缩验证示例。完成后再次运行 `pnpm build` 可恢复默认产物。

```sh
VITE_BASE_PATH=/demo/ BUILD_COMPRESSION=both pnpm build
node scripts/verify-compression.mjs
VITE_BASE_PATH=/demo/ pnpm preview
```

`hidden` 仍会生成映射文件，仅省略脚本中的引用。上传错误监控平台后移出发布目录。无需发布 `stats.html`、`coverage/` 或构建清单。

## 测试与提交

```sh
pnpm run ci
pnpm exec playwright install chromium
pnpm test:e2e
```

浏览器测试自动在 `127.0.0.1:4179` 启动生产预览。使用本机 Chrome 时可执行 `PW_CHANNEL=chrome pnpm test:e2e`。子目录测试需在构建和测试命令中传入相同的 `VITE_BASE_PATH`。失败追踪位于 `test-results/`。

### 所有用例都在 Launch browser 失败

在 Playwright UI 中打开 **Errors**。如果提示 `Executable doesn't exist` 且路径包含 `chromium_headless_shell`，执行 `pnpm exec playwright install --only-shell chromium` 安装当前版本需要的无头浏览器，然后在原窗口重新运行。升级 Playwright 后可能需要重新安装匹配版本。需要显示浏览器窗口时，使用上面的完整安装命令。

可选 Git 钩子位于 [.githooks](.githooks)。若仓库已有钩子，请先合并规则。执行 `git config --local core.hooksPath .githooks` 后，提交前自动处理暂存文件并检查提交标题，例如 `feat(router): 添加设置页`。安装依赖不会自动更改 Git 配置。

[GitHub Actions](.github/workflows/ci.yml) 在推送和拉取请求时额外验证根路径和子目录、双压缩产物、Docker 镜像与 Nginx 配置。默认不发布到任何环境。

## 发布

将 `dist/` 的内容放到与 `VITE_BASE_PATH` 一致的目录。前端路由回退到对应目录的 `index.html`，静态文件缺失时返回 404，API 请求单独转发。HTML 需要重新验证，带哈希的静态文件可长期缓存。滚动发布时建议短期保留上一版本的异步资源。

[Dockerfile](deploy/Dockerfile) 与 [Nginx 配置](deploy/default.conf.template) 演示根目录部署和 gzip。运行时的 `API_UPSTREAM` 填写容器可访问的后端地址，不带末尾斜杠。以下示例假设后端服务名为 `backend`，且已加入同一 Docker 网络。

```sh
docker build -f deploy/Dockerfile -t react-template .
docker run --rm react-template nginx -t
docker run --rm -p 8080:80 --network app-net -e API_UPSTREAM=http://backend:8080 react-template
```

只预览静态页面时，使用 `docker run --rm -p 8080:80 react-template` 即可。子目录部署需同步调整 Nginx 资源目录和 SPA 回退路径。Brotli 产物需要支持预压缩 Brotli 的 CDN 或服务器。
