import { exists, isPlainObject, isPromise } from '../../src/object';

describe('isPlainObject', () => {
  it('plain object', () => {
    expect(isPlainObject({ a: 1 })).toEqual(true);
  });
  it('null prototype', () => {
    expect(isPlainObject(Object.create(null))).toEqual(true);
  });
  it('null', () => {
    expect(isPlainObject(null)).toEqual(false);
  });
  it('array', () => {
    expect(isPlainObject([])).toEqual(false);
  });
  it('host objects', () => {
    expect(isPlainObject(new Error())).toEqual(false);
    expect(isPlainObject(new Date())).toEqual(false);
    expect(isPlainObject(/x/)).toEqual(false);
  });
});

describe('exists', () => {
  it('null and undefined', () => {
    expect(exists(null)).toEqual(false);
    expect(exists(undefined)).toEqual(false);
  });
  it('falsy values that exist', () => {
    expect(exists(0)).toEqual(true);
    expect(exists('')).toEqual(true);
    expect(exists(false)).toEqual(true);
  });
  it('objects and arrays', () => {
    expect(exists({})).toEqual(true);
    expect(exists([])).toEqual(true);
  });
});

describe('isPromise', () => {
  it('Promise', () => {
    expect(isPromise(Promise.resolve(1))).toEqual(true);
  });
  it('thenable object', () => {
    expect(isPromise({ then: () => undefined })).toEqual(true);
  });
  it('thenable function', () => {
    const fn = () => undefined;
    (fn as { then?: () => void }).then = () => undefined;
    expect(isPromise(fn)).toEqual(true);
  });
  it('null', () => {
    expect(isPromise(null)).toEqual(false);
  });
  it('primitives', () => {
    expect(isPromise(0)).toEqual(false);
    expect(isPromise('')).toEqual(false);
    expect(isPromise(false)).toEqual(false);
    expect(isPromise(undefined)).toEqual(false);
  });
  it('object without then', () => {
    expect(isPromise({})).toEqual(false);
    expect(isPromise([])).toEqual(false);
  });
  it('then that is not a function', () => {
    expect(isPromise({ then: 1 })).toEqual(false);
  });
});
