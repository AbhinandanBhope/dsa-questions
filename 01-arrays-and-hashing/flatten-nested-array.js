/**
 * Problem: Flatten Nested Array (LeetCode #2625)
 * Topic: Arrays & Hashing
 * Difficulty: Medium
 *
 * Given a multi-dimensional array `arr` and an optional `depth` (defaults to
 * `Infinity`), return a flattened version of that array without using `Array.prototype.flat`.
 *
 * Time Complexity: O(N), where N is the total number of elements across all levels
 * Space Complexity: O(N)
 */

const assert = require('node:assert/strict');

/**
 * @param {Array} arr
 * @param {number} [depth=Infinity]
 * @return {Array}
 */
function flattenArray(arr, depth = Infinity) {
  const result = [];
  const stack = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    stack.push([arr[i], depth]);
  }

  while (stack.length > 0) {
    const [item, remainingDepth] = stack.pop();

    if (Array.isArray(item) && remainingDepth > 0) {
      for (let i = item.length - 1; i >= 0; i--) {
        stack.push([item[i], remainingDepth - 1]);
      }
    } else {
      result.push(item);
    }
  }

  return result;
}

// Tests
assert.deepStrictEqual(flattenArray([1, [2, [3, [4]], 5]]), [1, 2, 3, 4, 5]);
assert.deepStrictEqual(flattenArray([1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12]], 0), [
  1,
  2,
  3,
  [4, 5, 6],
  [7, 8, [9, 10, 11], 12],
]);
assert.deepStrictEqual(flattenArray([1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12]], 1), [
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  [9, 10, 11],
  12,
]);
assert.deepStrictEqual(flattenArray([[], [[]], 1]), [1]);
assert.deepStrictEqual(flattenArray([]), []);

console.log('flatten-nested-array.js: all tests passed');
