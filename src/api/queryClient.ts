import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      // 短时间内返回同一页面时复用缓存，具体接口可独立覆盖。
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      retry: false,
    },
  },
});
