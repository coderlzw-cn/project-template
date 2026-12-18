import { mkdir, rename } from 'node:fs/promises';

// 保留体积分析所需的依赖图，让 dist 只包含可部署资源。
await mkdir('.cache/build', { recursive: true });
await rename('dist/.vite/manifest.json', '.cache/build/manifest.json');
