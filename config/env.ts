// 只接受站内绝对路径，路由 basename、静态资源和预览服务共用同一前缀。
export function normalizeBase(value = '/') {
  const base = value.trim();
  if (!/^\/(?:[\w-]+\/)*[\w-]*$/.test(base))
    throw new Error('VITE_BASE_PATH 应为 / 或 /demo/ 形式的路径');
  return base.endsWith('/') ? base : base + '/';
}

function httpAddress(value: string, key: string) {
  if (/^https?:\/\//.test(value) && URL.canParse(value)) {
    const url = new URL(value);
    if (!url.username && !url.password && !url.search && !url.hash)
      return value;
  }
  throw new Error(key + ' 应为不含凭据、查询参数和锚点的 HTTP(S) 地址');
}

// 在启动和构建时尽早发现配置错误，避免产物上线后才出现空白页。
export function readEnv(env: Record<string, string | undefined>) {
  const {
    VITE_APP_TITLE: title,
    VITE_API_BASE_URL: api,
    VITE_PROXY_TARGET: proxy,
  } = env;
  if (!title?.trim() || /[<>]/.test(title))
    throw new Error('请配置有效的 VITE_APP_TITLE');
  if (!api) throw new Error('请配置 VITE_API_BASE_URL');
  if (!/^\/(?!\/)[\w./-]*$/.test(api)) httpAddress(api, 'VITE_API_BASE_URL');
  if (proxy) httpAddress(proxy, 'VITE_PROXY_TARGET');
  const compression = env.BUILD_COMPRESSION ?? 'gzip';
  if (
    compression !== 'none' &&
    compression !== 'gzip' &&
    compression !== 'brotli' &&
    compression !== 'both'
  )
    throw new Error('BUILD_COMPRESSION 仅支持 none、gzip、brotli、both');
  const maps = env.BUILD_SOURCEMAP ?? 'false';
  if (!['false', 'true', 'hidden'].includes(maps))
    throw new Error('BUILD_SOURCEMAP 仅支持 false、true、hidden');
  return {
    base: normalizeBase(env.VITE_BASE_PATH),
    proxy,
    compression,
    sourcemap: maps === 'hidden' ? ('hidden' as const) : maps === 'true',
  } as const;
}

// 代理保留查询参数，/api 和 /api?x=1 都转到后端根路径。
export function rewriteApi(url: string) {
  return url.replace(/^\/api(?=\/)/, '').replace(/^\/api(?=\?|$)/, '/');
}
