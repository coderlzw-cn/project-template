import { toError } from '@/utils/error';
import { useCallback } from 'react';
import { create } from 'zustand';
import { useTranslation } from 'react-i18next';

import { useAppStore } from '@/stores/app';
import { DEFAULT_LANGUAGE, LANGUAGE_LABELS, isSupportedLanguage, SUPPORTED_LANGUAGES, type Language } from '@/i18n/language';

export const LANGUAGE_OPTIONS: Array<{ value: Language; label: string }> = SUPPORTED_LANGUAGES.map(value => ({
  value,
  label: LANGUAGE_LABELS[value],
}));

// i18n 是全局实例；共享忙碌状态，防止不同组件并发切换并交错写入持久化。
const useLanguageStatus = create<{ isChanging: boolean; error: Error | null }>(() => ({
  isChanging: false,
  error: null,
}));

export function useLanguage() {
  const { i18n } = useTranslation();
  const { isChanging, error } = useLanguageStatus();
  const applyLanguage = useCallback(
    async (nextLanguage: Language): Promise<boolean> => {
      if (!isSupportedLanguage(nextLanguage) || useLanguageStatus.getState().isChanging) return false;
      // 同步抢占锁；切换期间的新请求返回 false，由调用方禁用按钮或重试。
      useLanguageStatus.setState({ isChanging: true, error: null });

      try {
        const currentLanguage = i18n.resolvedLanguage;
        if (currentLanguage !== nextLanguage) {
          await i18n.changeLanguage(nextLanguage);
        }

        useAppStore.getState().setLanguage(nextLanguage);

        return true;
      } catch (changeError) {
        useLanguageStatus.setState({ error: toError(changeError) });
        return false;
      } finally {
        useLanguageStatus.setState({ isChanging: false });
      }
    },
    [i18n],
  );

  const changeLanguage = useCallback((language: Language) => applyLanguage(language), [applyLanguage]);

  const resetLanguage = useCallback(() => applyLanguage(DEFAULT_LANGUAGE), [applyLanguage]);

  const clearError = useCallback(() => useLanguageStatus.setState({ error: null }), []);

  return {
    language: i18n.resolvedLanguage ?? i18n.language,
    setLanguage: changeLanguage,
    resetLanguage,
    isChanging,
    error,
    clearError,
  };
}
