import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  base: '/menkyo/',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        top: page('index.html'),
        karimen: page('karimen/index.html'),
        honmen: page('honmen/index.html'),
        gazou: page('gazou/index.html'),
        ichiran: page('ichiran/index.html'),
        yogo: page('yogo/index.html'),
        matome: page('matome/index.html'),
        fukushu: page('fukushu/index.html'),
      },
    },
  },
});
