import type { PropsWithChildren } from 'react';
import { ThemeContext, useThemeController } from '@/hooks/useTheme';

// 根节点只挂载一个控制器，切换页面不会重建媒体查询监听或丢失内存状态。
export default function ThemeProvider({ children }: PropsWithChildren) {
  const theme = useThemeController();
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}
