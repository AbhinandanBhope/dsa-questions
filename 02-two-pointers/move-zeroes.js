/**
 * Problem: Move Zeroes (LeetCode #283)
 * Topic: Two Pointers
 * Difficulty: Easy
 *
 * Given an integer array `nums`, move all `0`s to the end of it while maintaining
 * the relative order of the non-zero elements in-place.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

const assert = require('node:assert/strict');

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function moveZeroes(nums) {
  let write = 0;

  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      if (read !== write) {
        [nums[write], nums[read]] = [nums[read], nums[write]];
      }
      write++;
    }
  }

  return nums;
}

// Tests
assert.deepStrictEqual(moveZeroes([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0]);
assert.deepStrictEqual(moveZeroes([0]), [0]);
assert.deepStrictEqual(moveZeroes([]), []);
assert.deepStrictEqual(moveZeroes([1, 2, 3]), [1, 2, 3]);
assert.deepStrictEqual(moveZeroes([0, 0, 1]), [1, 0, 0]);

console.log('move-zeroes.js: all tests passed');
