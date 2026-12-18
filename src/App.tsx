import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { lazy, Suspense } from 'react';
import PageLoading from '@/components/PageLoading';
import { queryClient } from '@/api/queryClient';

// 将路由实现与入口拆分，下载期间先展示加载提示。
const AppRouter = lazy(() => import('./router'));

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<PageLoading />}>
        <AppRouter />
      </Suspense>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
