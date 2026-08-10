import { defineConfig } from 'vite';
import { cp } from 'node:fs/promises';
import { resolve } from 'node:path';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserSite = repository?.endsWith('.github.io');

export default defineConfig({
  base: process.env.GITHUB_ACTIONS && repository && !isUserSite ? `/${repository}/` : '/',
  plugins: [
    {
      name: 'copy-runtime-animation-assets',
      apply: 'build',
      async writeBundle() {
        await cp(resolve('Jesko Jets_files'), resolve('dist', 'Jesko Jets_files'), {
          recursive: true,
        });
        await cp(resolve('zan-content.js'), resolve('dist', 'zan-content.js'));
      },
    },
  ],
});
