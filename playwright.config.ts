import { defineConfig } from '@playwright/test';
import { normalizeBase } from './config/env.ts';

// 使用已经构建的 dist 验证实际分包。测试端口固定，避免误连开发服务。
const baseURL =
  'http://127.0.0.1:4179' + normalizeBase(process.env.VITE_BASE_PATH);
export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL,
    locale: 'en-US',
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    channel: process.env.PW_CHANNEL,
  },
  webServer: {
    command: 'vite preview --host 127.0.0.1 --port 4179 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
});
