# @pixel-forge/sass-utils

## 0.3.0

### Minor Changes

- Add the `mouse-interaction` subpath. `mouse-interactive-background-color`, `mouse-interactive-color`, and `mouse-interactive-border-color` set a base color, then `:hover` and `:active`. Hover defaults to the base color, and active defaults to hover.

## 0.2.0

### Minor Changes

- 4148c0f: Add `layouts` with the `auto-grid` mixin, and `assertSize` for CSS length and percentage values.

## 0.1.0

### Minor Changes

- Initial release. Ships Sass source (not compiled CSS) as subpaths `assertion`, `color`, and `palette`. Requires Dart Sass 1.71+ for the `pkg:` importer.
