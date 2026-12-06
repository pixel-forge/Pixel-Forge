import { compile, compileError } from './_compile';

function expectedColor(property: string, base: string, hover: string, active: string): string {
  return [
    '.x {',
    `  ${property}: ${base};`,
    '}',
    '.x:hover {',
    `  ${property}: ${hover};`,
    '}',
    '.x:active {',
    `  ${property}: ${active};`,
    '}',
  ].join('\n');
}

describe.each([
  ['background-color', 'mouse-interactive-background-color'],
  ['color', 'mouse-interactive-color'],
  ['border-color', 'mouse-interactive-border-color'],
])('%s', (property: string, mixin: string) => {
  it('paints hover and active with the base color when only one argument is passed', () => {
    expect(compile(`@use "mouse-interaction" as Mi; .x { @include Mi.${mixin}(blue); }`)).toBe(
      expectedColor(property, 'blue', 'blue', 'blue'),
    );
  });

  it('lets active follow hover when active is omitted', () => {
    expect(
      compile(`@use "mouse-interaction" as Mi; .x { @include Mi.${mixin}(blue, darkblue); }`),
    ).toBe(expectedColor(property, 'blue', 'darkblue', 'darkblue'));
  });

  it('uses an explicit active color when all three arguments are passed', () => {
    expect(
      compile(
        `@use "mouse-interaction" as Mi; .x { @include Mi.${mixin}(blue, darkblue, navy); }`,
      ),
    ).toBe(expectedColor(property, 'blue', 'darkblue', 'navy'));
  });
});

describe('mouse-interaction index', () => {
  it('does not forward the private property mixin', () => {
    expect(
      compileError(
        '@use "mouse-interaction" as Mi; .x { @include Mi.mouse-interactive-property(color, blue, blue, blue); }',
      ),
    ).toContain('Undefined mixin');
  });
});
