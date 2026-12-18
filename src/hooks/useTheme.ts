import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';

import { ThemeMode, THEME_OPTIONS, useAppStore } from '@/stores/app';
export {
  ThemeMode,
  THEME_OPTIONS,
  DEFAULT_THEME_MODE,
  THEME_STORAGE_KEY,
} from '@/stores/app';
export type ThemeOption = (typeof THEME_OPTIONS)[number];
export type ResolvedTheme = typeof ThemeMode.LIGHT | typeof ThemeMode.DARK;

export const SYSTEM_DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return ThemeMode.LIGHT;

  return window.matchMedia(SYSTEM_DARK_MEDIA_QUERY).matches
    ? ThemeMode.DARK
    : ThemeMode.LIGHT;
}

export function resolveTheme(themeMode: ThemeMode): ResolvedTheme {
  if (themeMode === ThemeMode.SYSTEM) return getSystemTheme();

  return themeMode;
}

export function applyTheme(resolvedTheme: ResolvedTheme): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  const isDark = resolvedTheme === ThemeMode.DARK;

  root.classList.toggle('dark', isDark);

  root.dataset.theme = resolvedTheme;

  root.style.colorScheme = resolvedTheme;
}

export interface UseThemeResult {
  /**
   * 用户选择的主题模式。
   *
   * 可能是 light、dark 或 system。
   */
  themeMode: ThemeMode;

  /**
   * 最终实际生效的主题。
   *
   * 只会是 light 或 dark。
   */
  resolvedTheme: ResolvedTheme;

  /**
   * 是否为深色主题。
   */
  isDark: boolean;

  /**
   * 是否为浅色主题。
   */
  isLight: boolean;

  /**
   * 是否跟随系统。
   */
  isSystem: boolean;

  /**
   * 可用于 Select、Radio 等组件的主题选项。
   */
  themeOptions: typeof THEME_OPTIONS;

  /**
   * 设置主题模式。
   */
  setThemeMode: (themeMode: ThemeMode) => void;

  /**
   * 在浅色和深色主题之间切换。
   *
   * 调用后会退出 system 模式。
   */
  toggleTheme: () => void;

  /**
   * 重置为跟随系统。
   */
  resetTheme: () => void;
}

export const ThemeContext = createContext<UseThemeResult | null>(null);

export function useTheme(): UseThemeResult {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme 需要 ThemeProvider');
  return theme;
}

export function useThemeController(): UseThemeResult {
  const activeThemeTransitionRef = useRef<ViewTransition | null>(null);

  // 偏好由 Store 维护；实际系统配色与视图切换动画仅在浏览器中处理。
  const themeMode = useAppStore(state => state.themeMode);
  const saveThemeMode = useAppStore(state => state.setThemeMode);

  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() =>
    getSystemTheme(),
  );

  const resolvedTheme = useMemo(
    () =>
      themeMode === ThemeMode.SYSTEM ? systemTheme : resolveTheme(themeMode),
    [systemTheme, themeMode],
  );

  const commitThemeMode = useCallback(
    (nextThemeMode: ThemeMode, nextResolvedTheme: ResolvedTheme) => {
      applyTheme(nextResolvedTheme);
      saveThemeMode(nextThemeMode);
    },
    [saveThemeMode],
  );

  const setThemeMode = useCallback(
    (nextThemeMode: ThemeMode) => {
      const nextResolvedTheme = resolveTheme(nextThemeMode);
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (
        typeof document.startViewTransition !== 'function' ||
        prefersReducedMotion ||
        nextResolvedTheme === resolvedTheme
      ) {
        commitThemeMode(nextThemeMode, nextResolvedTheme);
        return;
      }

      // 连续切换时结束上一段动画，避免多个页面快照叠加。
      activeThemeTransitionRef.current?.skipTransition();

      const root = document.documentElement;
      root.dataset.themeTransition =
        nextResolvedTheme === ThemeMode.DARK ? 'to-dark' : 'to-light';

      const transition = document.startViewTransition(() => {
        // 在回调结束前同步提交新主题，保证浏览器截取到正确的新快照。
        flushSync(() => {
          commitThemeMode(nextThemeMode, nextResolvedTheme);
        });
      });

      activeThemeTransitionRef.current = transition;

      const cleanupTransition = () => {
        if (activeThemeTransitionRef.current !== transition) return;

        activeThemeTransitionRef.current = null;
        delete root.dataset.themeTransition;
      };

      void transition.finished.then(cleanupTransition, cleanupTransition);
    },
    [commitThemeMode, resolvedTheme],
  );

  const toggleTheme = useCallback(() => {
    setThemeMode(
      resolvedTheme === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK,
    );
  }, [resolvedTheme, setThemeMode]);

  const resetTheme = useCallback(() => {
    setThemeMode(ThemeMode.SYSTEM);
  }, [setThemeMode]);

  useEffect(() => {
    applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia(SYSTEM_DARK_MEDIA_QUERY);

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? ThemeMode.DARK : ThemeMode.LIGHT);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return {
    themeMode,
    resolvedTheme,

    isDark: resolvedTheme === ThemeMode.DARK,
    isLight: resolvedTheme === ThemeMode.LIGHT,
    isSystem: themeMode === ThemeMode.SYSTEM,

    themeOptions: THEME_OPTIONS,

    setThemeMode,
    toggleTheme,
    resetTheme,
  };
}
