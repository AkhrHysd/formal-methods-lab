export function anySatisfy(
  values: readonly number[],
  predicate: (n: number) => boolean,
): boolean {
  // TODO: Use for...of to check whether any value satisfies the predicate.
  throw new Error('anySatisfy is not implemented');
}

export function findWitness(
  values: readonly number[],
  predicate: (n: number) => boolean,
): number | undefined {
  // TODO: Use for...of to find the first value that satisfies the predicate.
  throw new Error('findWitness is not implemented');
}
