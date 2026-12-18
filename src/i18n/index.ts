import i18n, { dir, changeLanguage } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { appStoreApi } from '@/stores/app';
export { getBrowserLocale } from '@/stores/app';
import {
  DEFAULT_LANGUAGE,
  normalizeLanguage,
  SUPPORTED_LANGUAGES,
} from './constants';
import { resources } from './resources';

/**
 * 同步浏览器语言语义。dir 由 i18next 推导，未来增加阿拉伯语等 RTL 语言时无需再改布局入口。
 */
function setDocumentLanguage(
  language = i18n.resolvedLanguage ?? DEFAULT_LANGUAGE,
) {
  if (typeof document === 'undefined') return;

  const normalizedLanguage = normalizeLanguage(language);
  document.documentElement.lang = normalizedLanguage;
  document.documentElement.dir = dir(normalizedLanguage);
}

// namespace 直接从默认语言资源派生，新增业务语言包时无需手动维护初始化配置。
const namespaces = Object.keys(resources[DEFAULT_LANGUAGE]);

// Zustand 同步恢复偏好后再初始化语言，避免首屏先渲染默认语言。
const initialLanguage = appStoreApi.getState().language;

export const i18nReady = i18n
  .on('languageChanged', setDocumentLanguage)
  .use(initReactI18next)
  .init({
    resources, // 语言包资源
    lng: initialLanguage, // 当前初始化语言
    fallbackLng: DEFAULT_LANGUAGE, // 找不到翻译时降级语言
    supportedLngs: SUPPORTED_LANGUAGES, // 允许使用的语言列表
    load: 'currentOnly', // 仅加载当前选中语言，不去加载全部语种
    ns: namespaces, // 翻译命名空间列表
    defaultNS: 'common', // 默认翻译命名空间
    initAsync: false, // 是否异步初始化，false=同步阻塞初始化
    returnNull: false, // 缺失翻译键时禁止返回 null
    returnEmptyString: false, // 缺失翻译键时禁止返回空字符串
    returnObjects: false, // 禁止翻译返回对象，只返回字符串
    ignoreJSONStructure: false, // 按嵌套对象查找翻译，关闭平铺 key 的宽松解析
    saveMissing: import.meta.env.DEV, // 开发环境开启上报缺失的翻译key，方便补全文案
    missingKeyHandler: (languages, namespace, key) => {
      console.warn(
        `[i18n] 缺少翻译: languages=${languages.join(',')} namespace=${namespace} key=${key}`,
      );
    },
    interpolation: {
      escapeValue: false, // React 会对文本节点进行转义，重复转义会导致 HTML 实体显示异常。
    },
    react: {
      useSuspense: false, // 所有资源已同步打包，禁用 Suspense 可避免初始化异常时整页进入无边界等待状态。
    },
  })
  .then(() => {
    setDocumentLanguage();
    return i18n;
  })
  .catch((error: unknown) => {
    console.error('[i18n] 初始化失败', error);
    setDocumentLanguage(DEFAULT_LANGUAGE);
    return i18n;
  });

// 非 React 调用、重置和跨标签页同步也走同一条语言更新路径。
let languageChange: Promise<unknown> = i18nReady;
export function waitForLanguageChange() {
  return languageChange;
}

const unsubscribe = appStoreApi.subscribe((state, previous) => {
  if (state.language === previous.language) return;
  languageChange = changeLanguage(state.language);
  void languageChange.catch(error => console.error('[i18n] 切换失败', error));
});
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    unsubscribe();
    i18n.off('languageChanged', setDocumentLanguage);
  });
}

export default i18n;
