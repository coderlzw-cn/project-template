import { it, expect } from 'vitest';
import { createCookie } from '../../src/utils/cookie';
import { createAppStorage } from '../../src/lib/app-storage';
import { getRootCause, toError } from '../../src/utils/error';
import {
  matchSupportedLanguage,
  normalizeLanguage,
} from '../../src/i18n/constants';

it('浏览器存储不可用时，内存回退仍遵守 TTL', () => {
  let now = 100;
  const storage = createAppStorage({ storage: () => null, now: () => now });
  expect(storage.set('language', 'en-US', { ttlMs: 10 })).toEqual({
    ok: true,
    persisted: false,
  });
  expect(storage.get('language')).toBe('en-US');
  now += 11;
  expect(storage.get('language')).toBeUndefined();
});
it('Cookie 能读回中文，超出预算时拒绝写入', () => {
  const cookies = createCookie<{ name: string }>({
    document: { cookie: '' },
    maxCookieBytes: 128,
  });
  expect(cookies.set('name', '你好').ok).toBe(true);
  expect(cookies.get('name')).toBe('你好');
  expect(cookies.set('name', 'x'.repeat(200)).ok).toBe(false);
});
it('保留原始错误', () => {
  const cause = toError('offline');
  expect(getRootCause(new Error('request', { cause }))).toBe(cause);
});
it('规范化语言地区并回退到默认语言', () => {
  expect(matchSupportedLanguage('en_GB')).toBe('en-US');
  expect(normalizeLanguage('unknown')).toBe('zh-CN');
});
