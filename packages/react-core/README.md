# @pixel-forge/react-core

Standalone React components. Each component is its own entry, with its own CSS,
so installing the package and importing one component does not pull in the rest.

`react` is a peer dependency. This package does not bundle it.

## Install

```bash
npm i @pixel-forge/react-core react
```

```tsx
import { Button } from '@pixel-forge/react-core/button';
```

## Requirements

**ESM-only** — there is no CommonJS build. Requires React 18 or newer.

- **`import`** works in any modern bundler.
- **`require()`** works on **Node 22.12+** through Node's `require(esm)`. Read the
  named export off the module namespace.

### TypeScript

Use `moduleResolution` `bundler`, `nodenext`, or `node16`.

## License

MIT
