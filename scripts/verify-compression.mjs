import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { gunzipSync, brotliDecompressSync } from 'node:zlib';
import { strict as assert } from 'node:assert';

// CI 在双格式构建后执行。文件存在但内容过期时同样判为失败。
let checked = 0;
for (const name of readdirSync('dist', { recursive: true })) {
  if (
    !/^(?:index\.html|(?:css|js)\/.+\.(?:css|js))$/.test(
      name.replaceAll('\\', '/'),
    )
  )
    continue;
  const path = 'dist/' + name;
  const original = readFileSync(path);
  if (original.length < 1024) continue;
  for (const [ext, decode] of [
    ['.gz', gunzipSync],
    ['.br', brotliDecompressSync],
  ]) {
    assert(existsSync(path + ext), '缺少 ' + path + ext);
    assert(
      decode(readFileSync(path + ext)).equals(original),
      '解压结果与原文不一致 ' + path + ext,
    );
    checked++;
  }
}
assert(checked > 0, '未发现需要压缩的构建文件');
console.log('已验证 ' + checked + ' 个预压缩文件');
