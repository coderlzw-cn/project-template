import { ROUTES } from '@/constants/routes';

// 页面、导航和标题共用元数据。保持静态 import 路径，便于构建工具按页拆分。
export const pages = [
  { path: ROUTES.HOME, label: 'home', load: () => import('@/pages/home') },
  {
    path: ROUTES.COLORS,
    label: 'colors',
    load: () => import('@/pages/colors'),
  },
  {
    path: ROUTES.TYPOGRAPHY,
    label: 'typography',
    load: () => import('@/pages/typography'),
  },
  {
    path: ROUTES.BUTTONS,
    label: 'buttons',
    load: () => import('@/pages/buttons'),
  },
] as const;
