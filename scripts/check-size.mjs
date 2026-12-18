import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

// 按文件分别压缩，统计入口、路由、首页及其静态依赖，公共 chunk 只算一次。
const manifest = JSON.parse(readFileSync('.cache/build/manifest.json', 'utf8'));
const files = new Set();
function collect(key) {
  const chunk = manifest[key];
  if (!chunk)
    throw new Error('清单缺少入口 ' + key + '，请同步更新首页体积检查');
  if (files.has(chunk.file)) return;
  files.add(chunk.file);
  for (const css of chunk.css ?? []) files.add(css);
  for (const dep of chunk.imports ?? []) collect(dep);
}
for (const entry of [
  'index.html',
  'src/router/index.tsx',
  'src/pages/home/index.tsx',
])
  collect(entry);
let bytes = 0;
for (const file of files)
  bytes += gzipSync(readFileSync('dist/' + file)).length;
const limit = 180;
console.log(
  '首页 JS + CSS (gzip): ' +
    (bytes / 1024).toFixed(1) +
    ' KiB / ' +
    limit +
    ' KiB',
);
if (bytes > limit * 1024) process.exitCode = 1;
