# @pixel-forge/sass-utils

Sass shorthands, mixins, and functions. No runtime JavaScript. npm publishes
`src/` partials; there is no compiled CSS and no `dist/`.

Member docs are SassDoc comments on the SCSS (`///`). `/* */` is not used —
Sass would copy those into the consumer's CSS.

## Install

```bash
npm i @pixel-forge/sass-utils
```

Requires Dart Sass (`sass` or `sass-embedded`, 1.71+ for the `pkg:` importer).

## Summary

The public surface is the `exports` map in `package.json`: one subpath per
domain, each pointing at that domain's `_index.scss`.

| Subpath             | Domain                         |
| ------------------- | ------------------------------ |
| `assertion`         | Argument checks                |
| `color`             | Color functions                |
| `palette`           | Palette builders               |
| `layouts`           | Layout mixins                  |
| `mouse-interaction` | Mouse-interactive state mixins |

```scss
@use 'pkg:@pixel-forge/sass-utils/layouts' as Layouts;
```

## License

MIT
