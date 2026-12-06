import { defineConfig } from 'tsdown';

export default defineConfig((inline) => {
  const validate = !inline.watch;

  return {
    entry: ['src/*/index.ts'],
    root: 'src',
    format: ['esm'],
    platform: 'neutral',
    dts: true,
    sourcemap: true,
    exports: {
      customExports(exports) {
        for (const key of Object.keys(exports)) {
          if (key.endsWith('.css')) delete exports[key];
        }
        const root = exports['.'];
        if (typeof root === 'string') {
          const folder = root.split('/').at(-2);
          delete exports['.'];
          if (folder !== undefined) exports[`./${folder}`] = root;
        }
        return exports;
      },
    },
    deps: {
      neverBundle: ['react'],
    },
    css: {
      inject: true,
      splitting: true,
    },
    publint: validate,
    attw: validate && { profile: 'esm-only' },
  };
});
