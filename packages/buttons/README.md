# @pixel-forge/buttons

React buttons that run a sync or async action, show a loader while it is in
progress, then a success or failure state.

`react` is a peer dependency. This package does not bundle it.

## Install

```bash
npm i @pixel-forge/buttons react
```

## Import surface

There is no root entry point:

```tsx
import { Button } from '@pixel-forge/buttons/button';
```

| Subpath  | Exposes                |
| -------- | ---------------------- |
| `button` | `Button` and its types |

## Use

Each component is its own entry. The build compiles that component's SCSS into
a CSS file next to its JavaScript, and the JavaScript imports it. Importing one
component does not include another component's CSS. The app does not need Sass.

`children` is the idle label.
`action` may return a promise. While it runs, the button is disabled, `aria-busy`
is set, and the default spinner is shown. On success the label becomes `Saved`;
on a throw or rejection it becomes `Failed`. Both return to `children` after
1.5s. Pass `settleMs: 0` to keep the result until the next click.

```tsx
import { Button } from '@pixel-forge/buttons/button';

export function SaveButton() {
  return (
    <Button
      variant="primary"
      onClick={async () => {
        await fetch('/save', { method: 'POST' });
      }}
    >
      Save
    </Button>
  );
}
```

Override the result copy with `labels`, and the spinner with `loader`.

A second click during the run does nothing. `disabled` on the button is honored
in addition to the pending state.

## Variants

Default names are `primary`, `secondary`, `ghost`, and `danger`. They map to
`pf-button--primary` and so on. The element always also has `pf-button`.

Pass `variants` to add a name or replace a default class:

```tsx
<Button variant="quiet" variants={{ quiet: 'app-button app-button--quiet' }} action={remove}>
  Delete
</Button>
```

An unknown name throws during render.

## Requirements

**ESM-only** — there is no CommonJS build. Requires React 18 or newer.

- **`import`** works in any modern bundler.
- **`require()`** works on **Node 22.12+** through Node's `require(esm)`. Read the
  named export off the module namespace.

### TypeScript

Use `moduleResolution` `bundler`, `nodenext`, or `node16`.

## License

MIT
