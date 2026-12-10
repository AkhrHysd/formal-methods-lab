export function noSatisfy(
  values: readonly number[],
  predicate: (n: number) => boolean,
): boolean {
  // TODO: for...of で条件を満たす要素が存在しないかを判定する。
  throw new Error('noSatisfy is not implemented');
}

export function notAllSatisfy(
  values: readonly number[],
  predicate: (n: number) => boolean,
): boolean {
  // TODO: for...of で条件を満たさない要素が存在するかを判定する。
  throw new Error('notAllSatisfy is not implemented');
}
