import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// The organization's root page is reserved, so the app is served from /tiers/.
export default defineConfig({
  base: '/tiers/',
  build: {
    outDir: 'dist/tiers',
    rolldownOptions: { input: ['index.html', 'cards/index.html', 'combos/index.html'] },
  },
  plugins: [react()],
  test: { include: ['tests/**/*.test.ts'] },
});
