/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 部署子目录，运行时应使用 Vite 归一化后的 BASE_URL。 */
  readonly VITE_BASE_PATH: string;
  /** 应用标题 */
  readonly VITE_APP_TITLE: string;
  /** 客户端请求基础路径 */
  readonly VITE_API_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
