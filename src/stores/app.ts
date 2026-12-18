import { create } from 'zustand';
import {
  combine,
  devtools,
  persist,
  createJSONStorage,
} from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_LABELS,
  SUPPORTED_LANGUAGES,
  isSupportedLanguage,
  matchSupportedLanguage,
  type Language,
} from '@/i18n/constants';
import { appStorage } from '@/lib/app-storage';

// 首屏脚本也读取此键，修改时同步更新 index.html。
export const APP_STORAGE_KEY = 'app-store';
export const THEME_STORAGE_KEY = 'app-theme'; // 兼容旧版的独立主题偏好。
export const ThemeMode = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
} as const;
export type ThemeMode = (typeof ThemeMode)[keyof typeof ThemeMode];
export const DEFAULT_THEME_MODE = ThemeMode.SYSTEM;
export const THEME_OPTIONS = [
  { value: ThemeMode.LIGHT, label: '浅色' },
  { value: ThemeMode.DARK, label: '深色' },
  { value: ThemeMode.SYSTEM, label: '跟随系统' },
];
export const LANGUAGE_OPTIONS = SUPPORTED_LANGUAGES.map(value => ({
  value,
  label: LANGUAGE_LABELS[value],
}));

function isThemeMode(value: unknown): value is ThemeMode {
  return THEME_OPTIONS.some(option => option.value === value);
}

export function getBrowserLocale(): Language {
  if (typeof navigator === 'undefined') return DEFAULT_LANGUAGE;
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  for (const candidate of languages) {
    const language = matchSupportedLanguage(candidate);
    if (language) return language;
  }
  return DEFAULT_LANGUAGE;
}

interface Preferences {
  themeMode: ThemeMode;
  language: Language;
  // 仅切换主题时，不能把浏览器自动识别的语言固定成手动偏好。
  followBrowser: boolean;
}

function defaults(): Preferences {
  return {
    themeMode: DEFAULT_THEME_MODE,
    language: getBrowserLocale(),
    followBrowser: true,
  };
}

// 没有新记录时兼容旧版；仅在下一次主动修改时写入统一的 app-store。
function initialPreferences(): Preferences {
  const prefs = defaults();
  if (typeof window === 'undefined') return prefs;
  try {
    const mode = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeMode(mode)) prefs.themeMode = mode;
  } catch {
    /* 存储受限时保持跟随系统。 */
  }
  const language = appStorage.get('language');
  if (language) {
    prefs.language = language;
    prefs.followBrowser = false;
  }
  return prefs;
}

const appStore = combine(
  defaults(),
  (set: (update: (state: Preferences) => void) => void) => ({
    setLanguage(language: Language) {
      if (!isSupportedLanguage(language)) return;
      set(state => {
        state.language = language;
        state.followBrowser = false;
      });
    },
    resetLanguage() {
      set(state => {
        state.language = getBrowserLocale();
        state.followBrowser = true;
      });
    },
    setThemeMode(mode: ThemeMode) {
      if (!isThemeMode(mode)) return;
      try {
        set(state => {
          state.themeMode = mode;
        });
      } catch (error) {
        // persist 在更新内存后写入存储，空间不足时本次主题仍然生效。
        if (!(error instanceof DOMException)) throw error;
      }
    },
    reset() {
      set(state => {
        Object.assign(state, defaults());
      });
    },
  }),
);

export type AppStore = ReturnType<typeof appStore>;

export const useAppStore = create<AppStore>()(
  devtools(
    persist(immer(appStore), {
      name: APP_STORAGE_KEY,
      // 隐私模式或损坏的 JSON 不应阻止初始化。写入失败由调用方处理。
      storage: createJSONStorage<Preferences>(() => ({
        getItem(key) {
          try {
            const raw = window.localStorage.getItem(key);
            if (raw) JSON.parse(raw);
            return raw;
          } catch {
            return null;
          }
        },
        setItem(key, value) {
          window.localStorage.setItem(key, value);
        },
        removeItem(key) {
          window.localStorage.removeItem(key);
        },
      })),
      partialize: ({ themeMode, language, followBrowser }) => ({
        themeMode,
        language,
        followBrowser,
      }),
      // 逐项校验，避免损坏或旧版本的缓存覆盖 action。
      merge: (stored, current) => {
        const saved = stored as Partial<Preferences> | undefined;
        if (!saved) return { ...current, ...initialPreferences() };
        const followBrowser =
          saved.followBrowser === true || !isSupportedLanguage(saved.language);
        return {
          ...current,
          themeMode: isThemeMode(saved.themeMode)
            ? saved.themeMode
            : DEFAULT_THEME_MODE,
          followBrowser,
          language:
            !followBrowser && isSupportedLanguage(saved.language)
              ? saved.language
              : getBrowserLocale(),
        };
      },
    }),
    { name: 'AppStore', enabled: import.meta.env.DEV },
  ),
);

export const appStoreApi = useAppStore;

// 重新读取跨标签页更新，不经 set 写回，避免循环触发 storage 事件。
export function syncPreferences(event: StorageEvent) {
  if (
    event.key === APP_STORAGE_KEY ||
    event.key === THEME_STORAGE_KEY ||
    event.key === null
  )
    void appStoreApi.persist?.rehydrate();
}
