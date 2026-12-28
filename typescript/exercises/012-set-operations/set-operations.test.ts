import { describe, test,expect } from 'vitest';
import { union, intersection, difference } from './set-operations.js';

const cases = [
  { a: [], b: [], union: [],intersection: [],differnce: [] },
  { a: [], b: [1, 2], union: [1,2],intersection:[],differnce: [] },
  { a: [1, 2], b: [], union: [1,2],intersection: [],differnce: [1,2] },
  { a: [1, 2], b: [1, 2], union: [1,2],intersection: [1,2],differnce: [] },
  { a: [1, 2], b: [2, 3], union: [1,2,3],intersection: [2],differnce: [1] },
  { a: [1, 2], b: [3, 4], union: [1,2,3,4],intersection: [],differnce: [1,2] },
];

for (const [name, operation] of Object.entries({ union, intersection, difference })) {
  describe(name, () => {
    test.each(cases)('case %#', ({ a, b,union,intersection,differnce }) => {
      const left = new Set(a);
      const right = new Set(b);
      const actual = operation(left, right);
      if(name === 'union'){
        expect(actual).toStrictEqual(new Set(union))
      }
      if(name === 'intersection'){
        expect(actual).toStrictEqual(new Set(intersection))
      }
      if(name === 'difference') {
        expect(actual).toStrictEqual(new Set(differnce))
      }
      expect(actual !== left && actual !== right).toBe(true)
      expect(left).toEqual(new Set(a))
      expect(right).toEqual(new Set(b))
    });
  });
}
