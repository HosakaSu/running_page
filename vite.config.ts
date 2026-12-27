import process from 'node:process';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import yaml from '@modyfi/vite-plugin-yaml';
import {
  activitiesSplitPlugin,
  chinaMapPathsPlugin,
  inlineSvgPlugin,
} from './plugins/viteBuildPlugins.ts';

const ROOT_DIR = import.meta.dirname;

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    {
      name: 'config-default-theme-html',
      transformIndexHtml(html) {
        let theme = 'dark';
        let palette = 'midnight';
        try {
          const yamlText = fs.readFileSync(
            path.resolve(process.cwd(), './config.yml'),
            'utf-8'
          );
          const match = yamlText.match(/^theme\s*:\s*['"]?([a-z]+)['"]?/m);
          if (
            match &&
            (match[1] === 'light' ||
              match[1] === 'dark' ||
              match[1] === 'system')
          ) {
            theme = match[1];
          }
          const paletteMatch = yamlText.match(
            /^color_palette\s*:\s*['"]?([a-z]+)['"]?/m
          );
          if (
            paletteMatch &&
            ['midnight', 'terracotta', 'aurora', 'cyber'].includes(
              paletteMatch[1]
            )
          ) {
            palette = paletteMatch[1];
          }
        } catch {
          // Fall back to defaults when config.yml is missing or unreadable
        }
        return html
          .replaceAll('__DEFAULT_THEME__', theme)
          .replaceAll('__DEFAULT_PALETTE__', palette);
      },
    },
    activitiesSplitPlugin(ROOT_DIR),
    chinaMapPathsPlugin(ROOT_DIR),
    inlineSvgPlugin(),
    react(),
    tailwindcss(),
    yaml(),
  ],
  base: process.env.PATH_PREFIX ? `${process.env.PATH_PREFIX}/` : '/',
  define: {
    'import.meta.env.VERCEL': JSON.stringify(process.env.VERCEL),
  },
  resolve: {
    alias: {
      '@': path.resolve(ROOT_DIR, './src'),
      '@config': path.resolve(ROOT_DIR, 'config.yml'),
      '@core': path.resolve(ROOT_DIR, './src/core'),
      '@themes': path.resolve(ROOT_DIR, './src/themes'),
      '@assets': path.resolve(ROOT_DIR, './assets'),
    },
  },
  build: {
    manifest: true,
    modulePreload: true,
    outDir: './dist',
  },
});
