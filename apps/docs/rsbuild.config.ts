import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import path from 'path';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],
  resolve: {
    alias: {
      '@repo/ui/button.css': path.resolve(
        __dirname,
        '../../packages/ui/dist/button.css',
      ),
      '@repo/ui/styles.css': path.resolve(
        __dirname,
        '../../packages/ui/dist/styles.css',
      ),
      '@repo/ui': path.resolve(__dirname, '../../packages/ui'),
    },
  },
});
