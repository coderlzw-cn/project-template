import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ThemeProvider from '@/providers/ThemeProvider';
import App from '@/App.tsx';
import ErrorBoundary from '@/components/ErrorBoundary';
// 字体随产物部署，避免首屏等待外部字体服务。
import '@fontsource-variable/dm-sans';
import '@fontsource/instrument-serif/latin-400.css';
import '@/assets/styles/global.css';

import { Inspector } from 'react-dev-inspector';
import './i18n';
import { syncPreferences } from '@/stores/app';

// 只订阅一次，热更新时销毁旧监听。
window.addEventListener('storage', syncPreferences);
if (import.meta.hot)
  import.meta.hot.dispose(() =>
    window.removeEventListener('storage', syncPreferences),
  );

// 新版本发布后旧页面可能找不到异步资源。保留原异常供边界捕获，
// 由用户确认刷新，避免网络中断时自动重载或丢失未提交的输入。
window.addEventListener('vite:preloadError', () => {
  document.documentElement.dataset.chunkError = 'true';
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      {import.meta.env.DEV && <Inspector />}
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
);
