import { exists } from "../object";

/**
 * Filters an array of items to only those that exist.  
 * An item exists if it is neither undefined nor null.
 */
export function filterExists<T>(items: (T | undefined | null | void)[]): T[] {
    return items.filter(item => exists(item)) as T[];
}