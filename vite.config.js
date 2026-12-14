import { env } from 'node:process';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const repoName = env.GITHUB_REPOSITORY?.split('/')[1];
const githubBase = repoName
  ? repoName.endsWith('.github.io')
    ? '/'
    : `/${repoName}/`
  : '/Portfolio/';

// https://vite.dev/config/
export default defineConfig({
  base: env.GITHUB_PAGES === 'true' ? githubBase : '/',
  plugins: [react()],
});
