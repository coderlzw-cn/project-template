import { describe, expect, it } from 'vitest';
import { normalizeBase, readEnv, rewriteApi } from '../../config/env.ts';

const defaults = { VITE_APP_TITLE: 'Example', VITE_API_BASE_URL: '/api/v1' };
describe('构建环境', () => {
  it('归一化根路径和嵌套目录', () => {
    expect(normalizeBase()).toBe('/');
    expect(normalizeBase('/apps/template')).toBe('/apps/template/');
    expect(readEnv(defaults)).toMatchObject({
      compression: 'gzip',
      sourcemap: false,
    });
  });
  it.each([
    { VITE_BASE_PATH: '//host/' },
    { VITE_BASE_PATH: '/../' },
    { VITE_APP_TITLE: '' },
    { VITE_API_BASE_URL: 'api' },
    { VITE_PROXY_TARGET: 'file:///tmp' },
    { BUILD_COMPRESSION: 'zip' },
    { BUILD_SOURCEMAP: 'yes' },
  ])('拒绝无效配置 %o', overrides => {
    expect(() => readEnv({ ...defaults, ...overrides })).toThrow();
  });
  it('允许独立接口域名和隐藏映射文件', () => {
    expect(
      readEnv({
        ...defaults,
        VITE_API_BASE_URL: 'https://example.org/v1',
        BUILD_SOURCEMAP: 'hidden',
      }).sourcemap,
    ).toBe('hidden');
  });
  it.each([
    ['/api', '/'],
    ['/api?x=1', '/?x=1'],
    ['/api/v1/users?q=a', '/v1/users?q=a'],
    ['/apiary', '/apiary'],
  ])('代理 %s', (url, result) => expect(rewriteApi(url)).toBe(result));
});
