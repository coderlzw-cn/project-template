import { pages } from './pages';
import PageLoading from '@/components/PageLoading';
import { createBrowserRouter, RouterProvider } from 'react-router';
import RouteError from '@/components/RouteError';
import { ROUTES } from '@/constants/routes';
import BaseLayout from '@/layouts';

const router = createBrowserRouter(
  [
    {
      path: ROUTES.HOME,
      Component: BaseLayout,
      // 首次直达深层链接时，布局尚未挂载，由根路由显示加载提示。
      HydrateFallback: PageLoading,
      // 路由级错误边界：捕获 loader/懒加载/渲染错误
      ErrorBoundary: RouteError,
      children: [
        ...pages.map(page => {
          const lazy = async () => ({ Component: (await page.load()).default });
          return page.path === ROUTES.HOME
            ? { index: true as const, lazy }
            : { path: page.path, lazy };
        }),
        {
          path: ROUTES.NOT_FOUND,
          lazy: async () => ({
            Component: (await import('@/pages/not-found')).default,
          }),
        },
      ],
    },
  ],
  {
    // 站内链接使用相对应用根目录的路径，避免在每个页面重复拼接前缀。
    basename: import.meta.env.BASE_URL,
  },
);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
