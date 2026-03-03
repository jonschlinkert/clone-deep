/**
 * TypeScript type definitions for clone-deep
 * https://github.com/jonschlinkert/clone-deep
 */

type Primitive = string | number | boolean | null | undefined;

type CloneObjectDeep<T, InstanceClone extends ((value: T) => any) | undefined> = {
  [K in keyof T]: T[K] extends Primitive
    ? T[K]
    : T[K] extends object
      ? CloneObjectDeep<T[K], InstanceClone>
      : T[K];
};

/**
 * Recursively (deep) clone JavaScript native types.
 */
declare function cloneDeep<T>(
  value: T,
  instanceClone?: (value: T) => any
): CloneObjectDeep<T, typeof instanceClone>;

export = cloneDeep;
