import { readEnv, rewriteApi } from './config/env.ts';
import path from 'node:path';
import {
  defineConfig,
  loadEnv,
  type PluginOption,
  type UserConfig,
} from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(async ({ command, mode, isPreview }) => {
  const root = import.meta.dirname;
  const {
    base,
    proxy,
    compression: encoding,
    sourcemap,
  } = readEnv(loadEnv(mode, root, ['VITE_', 'BUILD_']));
  const plugins: PluginOption[] = [react(), tailwindcss()];
  const lifecycle = process.env.npm_lifecycle_event;
  const needsBuildManifest =
    lifecycle === 'build:app' || lifecycle === 'build:analyze';

  if (command === 'build') {
    // 只在打包时加载编译器、图片优化和压缩插件，减少开发启动和热更新开销。
    const [{ default: babelPlugin }, { ViteImageOptimizer }, { precompress }] =
      await Promise.all([
        import('@rolldown/plugin-babel'),
        import('vite-plugin-image-optimizer'),
        import('./config/compression.ts'),
      ]);
    plugins.push(
      babelPlugin({ presets: [reactCompilerPreset()] }),
      ViteImageOptimizer({}),
      // 部署服务器需支持直接返回预压缩的 .gz / .br 文件。
      encoding !== 'none' && precompress(encoding),
    );

    // pnpm build:analyze 使用生产环境变量，额外计算压缩体积并生成报告。
    if (lifecycle === 'build:analyze') {
      const { visualizer } = await import('rollup-plugin-visualizer');
      plugins.push(
        visualizer({
          filename: 'stats.html',
          gzipSize: true,
          brotliSize: true,
        }),
      );
    }
  } else if (!isPreview) {
    // 组件定位只在开发服务器中启用，预览服务不挂载调试中间件。
    const { inspectorServer } =
      await import('@react-dev-inspector/vite-plugin');
    plugins.push(inspectorServer());
    if (process.env.npm_lifecycle_event === 'dev:inspect') {
      const { default: inspect } = await import('vite-plugin-inspect');
      plugins.push(inspect());
    }
  }

  return {
    base,
    plugins,
    resolve: { alias: { '@': path.resolve(root, 'src') } },
    server: {
      open: !process.env.CI,
      // 只预热首屏常用模块，避免启动时编译所有懒加载页面。
      warmup: {
        clientFiles: [
          './src/main.tsx',
          './src/App.tsx',
          './src/router/index.tsx',
          './src/pages/home/index.tsx',
        ],
      },
      // 本地使用 HTTP。仅代理 /api 路径，保留后端地址自身的协议。
      proxy: proxy
        ? {
            '^/api(?:/|[?]|$)': {
              target: proxy,
              changeOrigin: true,
              rewrite: rewriteApi,
            },
          }
        : undefined,
    },
    build: {
      // 构建结束后将清单移到 .cache/build，体积检查与发布复用同一份产物。
      manifest: needsBuildManifest,
      sourcemap,
      // 常规构建跳过压缩体积统计，按路由保留独立 CSS。
      reportCompressedSize: false,
      cssCodeSplit: true,
      minify: 'oxc',
      rolldownOptions: {
        output: {
          // React 运行时独立缓存，业务代码变化时可复用原文件。
          codeSplitting: {
            groups: [
              {
                name: 'react-runtime',
                test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              },
            ],
          },
          entryFileNames: 'js/[name]-[hash].js',
          chunkFileNames: 'js/[name]-[hash].js',
          // 按资源类型归档，内容哈希便于部署时启用长期缓存。
          assetFileNames: ({ names }) => {
            const name = names[0] ?? '';
            if (/\.css$/i.test(name)) return 'css/[name]-[hash][extname]';
            if (/\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(name))
              return 'images/[name]-[hash][extname]';
            if (/\.(woff2?|ttf|otf|eot)$/i.test(name))
              return 'fonts/[name]-[hash][extname]';
            return 'media/[name]-[hash][extname]';
          },
        },
      },
    },
  } satisfies UserConfig;
});
