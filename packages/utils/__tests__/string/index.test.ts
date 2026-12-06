import { joinStrings } from '../../src/string';

describe('joinStrings', () => {
  it('joins with the default space', () => {
    expect(joinStrings(['a', 'b', 'c'])).toEqual('a b c');
  });
  it('joins with a custom joiner', () => {
    expect(joinStrings(['a', 'b'], '-')).toEqual('a-b');
  });
  it('drops falsy entries', () => {
    expect(joinStrings(['a', false, undefined, '', 'b'])).toEqual('a b');
  });
  it('empty and all-falsy input', () => {
    expect(joinStrings([])).toEqual('');
    expect(joinStrings([false, undefined, ''])).toEqual('');
  });
  it('single string', () => {
    expect(joinStrings(['a'])).toEqual('a');
  });
});
