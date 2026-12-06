import { filterExists } from "../array/_filters";

/**
 * Filters an array of items to only strings, then combines 
 * them into a single string with a joiner.  
 */
export function joinStrings(strings: (string | boolean | undefined)[], joiner: string = ' '): string {
    return filterExists(strings.filter(str => !!str)).join(joiner);
}