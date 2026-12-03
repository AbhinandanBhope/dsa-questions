/**
 * Problem: Move Zeroes to Beginning
 * Topic: Two Pointers
 * Difficulty: Easy
 *
 * Given an integer array `nums`, move all `0`s to the beginning of the array
 * in-place while maintaining the relative order of the non-zero elements.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

const assert = require('node:assert/strict');

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function moveZeroesToBeginning(nums) {
  let write = nums.length - 1;

  for (let read = nums.length - 1; read >= 0; read--) {
    if (nums[read] !== 0) {
      nums[write] = nums[read];
      write--;
    }
  }

  while (write >= 0) {
    nums[write] = 0;
    write--;
  }

  return nums;
}

// Tests
assert.deepStrictEqual(moveZeroesToBeginning([1, 0, 2, 0, 3]), [0, 0, 1, 2, 3]);
assert.deepStrictEqual(moveZeroesToBeginning([0, 1, 0, 3, 12]), [0, 0, 1, 3, 12]);
assert.deepStrictEqual(moveZeroesToBeginning([0, 0]), [0, 0]);
assert.deepStrictEqual(moveZeroesToBeginning([1, 2, 3]), [1, 2, 3]);
assert.deepStrictEqual(moveZeroesToBeginning([]), []);

console.log('move-zeroes-to-beginning.js: all tests passed');
