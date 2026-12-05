import { filterExists } from '../../src/array/_filters';

describe('filterExists', () => {
  it('drops null and undefined', () => {
    expect(filterExists([1, null, undefined, 2])).toEqual([1, 2]);
  });
  it('keeps falsy values that exist', () => {
    expect(filterExists([0, '', false, null])).toEqual([0, '', false]);
  });
  it('empty array', () => {
    expect(filterExists([])).toEqual([]);
  });
});
