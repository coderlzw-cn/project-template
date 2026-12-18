import { combine, devtools, persist } from 'zustand/middleware';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import {
  DEFAULT_LANGUAGE,
  type Language,
  isSupportedLanguage,
} from '@/i18n/constants';
import { DEFAULT_THEME_MODE, type ThemeMode } from '@/hooks/useTheme';

// 应用级状态只保存跨页面使用的用户偏好。
const appState: { language: Language; themeMode: ThemeMode } = {
  language: DEFAULT_LANGUAGE,
  themeMode: DEFAULT_THEME_MODE,
};

const appActions = (
  set: (updater: (state: typeof appState) => void) => void,
) => ({
  // 语言值先经过白名单校验，避免无效语言进入全局状态。
  setLanguage: (language: Language) => {
    if (!isSupportedLanguage(language)) return;
    set(state => {
      state.language = language;
    });
  },
  // immer 允许直接修改 state，更新时仍会生成不可变的新状态。
  setThemeMode: (themeMode: ThemeMode) => {
    set(state => {
      state.themeMode = themeMode;
    });
  },
  // 恢复应用偏好的默认值。
  reset: () => {
    set(state => {
      state.language = DEFAULT_LANGUAGE;
      state.themeMode = DEFAULT_THEME_MODE;
    });
  },
});

// combine 将状态和操作合并为一个完整的 store 类型。
export type AppStore = typeof appState & ReturnType<typeof appActions>;

// combine 负责组合状态和操作，后续中间件按从内到外的顺序叠加。
const appStore = combine(appState, appActions);

/**
 * 应用级 Zustand store。
 *
 * 中间件组合顺序如下。
 * - immer 让操作可以直接修改 draft 状态。
 * - persist 将 partialize 选出的字段保存到 localStorage。
 * - devtools 将状态变化同步到 Redux DevTools，便于调试。
 */
export const useAppStore = create<AppStore>()(
  devtools(
    persist(immer(appStore), {
      // 该名称同时作为 localStorage 的 key 和 DevTools 中的 store 名称。
      name: 'app-store',
      // 只持久化用户偏好，避免把操作函数写入存储。
      partialize: state => ({
        language: state.language,
        themeMode: state.themeMode,
      }),
    }),
    { name: 'AppStore' },
  ),
);

// 非 React 场景可通过该 API 读取或更新 store。
export const appStoreApi = useAppStore;
