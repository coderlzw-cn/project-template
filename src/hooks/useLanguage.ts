import { type Language, isSupportedLanguage } from '@/i18n/constants';
import { useAppStore } from '@/stores/app';
import { waitForLanguageChange } from '@/i18n';
import { toError } from '@/utils/error';
import { useCallback, useState } from 'react';

export { LANGUAGE_OPTIONS } from '@/stores/app';
export interface LanguageOption {
  value: Language;
  label: string;
}

// 语言资源已同步加载。保留原 Hook 的 Promise 返回值和错误提示接口。
export function useLanguage() {
  const language = useAppStore(state => state.language);
  const select = useAppStore(state => state.setLanguage);
  const reset = useAppStore(state => state.resetLanguage);
  const [isChanging, setIsChanging] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const apply = useCallback(
    async (next?: Language) => {
      setError(null);
      setIsChanging(true);
      try {
        if (next === undefined) reset();
        else if (isSupportedLanguage(next)) select(next);
        else return false;
        await waitForLanguageChange();
        return true;
      } catch (reason) {
        setError(toError(reason));
        return false;
      } finally {
        setIsChanging(false);
      }
    },
    [select, reset],
  );
  const setLanguage = useCallback((value: Language) => apply(value), [apply]);
  const resetLanguage = useCallback(() => apply(), [apply]);
  const clearError = useCallback(() => setError(null), []);
  return {
    language,
    setLanguage,
    resetLanguage,
    isChanging,
    error,
    clearError,
  };
}
