import { defineConfig, mergeConfig } from 'vitest/config';
import { baseTestConfig } from '../../configs/test/vitest.base.ts';

export default mergeConfig(
  baseTestConfig,
  defineConfig({
    plugins: [
      {
        name: 'stub-scss',
        load(id) {
          if (id.endsWith('.scss')) return '';
        },
      },
    ],
    test: {
      environment: 'happy-dom',
      include: ['**/__tests__/**/*.test.ts', '**/__tests__/**/*.test.tsx'],
    },
  }),
);
