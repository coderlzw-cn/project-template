import { useEffect } from 'react';
import {
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigation,
} from 'react-router';
import { useTranslation } from 'react-i18next';
import PageLoading from '@/components/PageLoading';
import { pages } from '@/router/pages';

// 提前请求用户即将访问的模块，加载异常留给真正导航时的错误边界处理。
function preload(load: () => Promise<unknown>) {
  void load().catch(() => undefined);
}

export default function BaseLayout() {
  const { t } = useTranslation('common');
  const { pathname } = useLocation();
  const active = pages.find(
    ({ path }) => path === (pathname.replace(/\/+$/, '') || '/').toLowerCase(),
  );
  // 标题随路由和当前语言更新，站点名来自环境配置。
  const title = active ? t(`showcase.${active.label}`) : t('feedback.notFound');
  useEffect(() => {
    document.title = title + ' · ' + import.meta.env.VITE_APP_TITLE;
  }, [title]);
  const pending = useNavigation().state !== 'idle';
  return (
    <>
      <ScrollRestoration />
      <nav
        aria-label={t('showcase.navigation')}
        className='flex justify-center gap-1 border-b border-border bg-card px-2 py-3 text-sm'
      >
        {pages.map(({ path: to, label: key, load }) => (
          <NavLink
            key={to}
            onPointerEnter={() => preload(load)}
            onFocus={() => preload(load)}
            end
            to={to}
            className={({ isActive }) =>
              'rounded-full px-2 py-2 transition-colors sm:px-4 ' +
              (isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent')
            }
          >
            {t(`showcase.${key}`)}
          </NavLink>
        ))}
      </nav>
      {/* 保留原页面状态，等待目标路由就绪后再切换。 */}
      <div aria-busy={pending} inert={pending}>
        <Outlet />
      </div>
      {pending && <PageLoading />}
    </>
  );
}
