import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

// 工具函数在 Node 环境测试，避免启动开发服务器、加载浏览器插件。
export default defineConfig({
  resolve: { alias: { '@': resolve(import.meta.dirname, 'src') } },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: [
        'config/**/*.ts',
        'src/utils/**/*.ts',
        'src/lib/**/*.ts',
        'src/i18n/constants.ts',
      ],
      reporter: ['text', 'html'],
    },
  },
});
