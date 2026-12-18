import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { gzip, brotliCompress, constants } from 'node:zlib';
import type { Plugin } from 'vite';

const toGzip = promisify(gzip);
const toBrotli = promisify(brotliCompress);

// 两种算法共用同一次文件读取。只处理当前 bundle 的文本资源，跳过映射、字体和图片。
export function precompress(encoding: 'gzip' | 'brotli' | 'both'): Plugin {
  return {
    name: 'template:precompress',
    apply: 'build',
    async writeBundle({ dir }, bundle) {
      if (!dir) return;
      await Promise.all(
        Object.keys(bundle).map(async name => {
          if (
            !/\.(?:html|css|m?js|json)$/i.test(name) ||
            name.startsWith('.vite/')
          )
            return;
          const path = join(dir, name);
          const source = await readFile(path);
          if (source.length < 1024) return;
          if (encoding !== 'brotli')
            await writeFile(path + '.gz', await toGzip(source, { level: 9 }));
          // 使用中等质量，避免 Brotli 最高压缩级别占用过长的构建时间。
          if (encoding !== 'gzip')
            await writeFile(
              path + '.br',
              await toBrotli(source, {
                params: { [constants.BROTLI_PARAM_QUALITY]: 6 },
              }),
            );
        }),
      );
    },
  };
}
