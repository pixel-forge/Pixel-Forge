# @pixel-forge/react-core

Standalone React components. Each component is its own entry, with its own CSS,
so installing the package and importing one component does not pull in the rest.

`react` is a peer dependency. This package does not bundle it.

## Install

```bash
npm i @pixel-forge/react-core react
```

There is no root entry. Import the component you need:

```tsx
import { Button } from '@pixel-forge/react-core/Button';
import { Input } from '@pixel-forge/react-core/Input';
import { TextArea } from '@pixel-forge/react-core/TextArea';
```

| Subpath    | Exposes                                                                 |
| ---------- | ----------------------------------------------------------------------- |
| `Button`   | Action button. Shows in-progress, then success or failure.             |
| `Input`    | Text input. `Input.Email`, `Input.Password`, `Input.Search`, `Input.Tel`, `Input.URL`, and `Input.Number` set a default `type`. Your props override those defaults. |
| `TextArea` | Multiline text input. Grows with its content.                          |

`0.1.0` exported Button from `@pixel-forge/react-core/button`. That path is now `Button`.

## Requirements

**ESM-only** — there is no CommonJS build. Requires React 18 or newer.

- **`import`** works in any modern bundler.
- **`require()`** works on **Node 22.12+** through Node's `require(esm)`. Read the
  named export off the module namespace.

### TypeScript

Use `moduleResolution` `bundler`, `nodenext`, or `node16`.

## License

MIT
