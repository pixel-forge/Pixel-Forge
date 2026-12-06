export function isEmptyObject<T extends object>(obj: T): boolean {
  return Object.keys(obj).length === 0 && obj.constructor === Object;
}

/**
 * True when `value` is a plain object (`{}` or `Object.create(null)`).  
 * False for `null`, arrays, and host objects (`Error`, `Date`, `RegExp`, …).
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value))
    return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * True when `value` is not undefined or null.  
 * False otherwise.
 */
export function exists<T>(value: T | undefined | null): value is T {
  return value !== undefined && value !== null;
}

/**
 * True when `value` is a promise, false otherwise.  
 * Checked by being a "thenable" object
 */
export function isPromise<T>(
  value: T,
): value is Extract<T, PromiseLike<unknown>> {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null &&
    typeof (value as unknown as PromiseLike<unknown>).then === 'function'
  );
}