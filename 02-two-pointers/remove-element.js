/**
 * Problem: Remove Element (LeetCode #27)
 * Topic: Two Pointers
 * Difficulty: Easy
 *
 * Given an integer array `nums` and an integer `val`, remove all occurrences
 * of `val` in-place and return the number of elements not equal to `val`.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

const assert = require('node:assert/strict');

/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
function removeElement(nums, val) {
  let write = 0;

  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== val) {
      nums[write] = nums[read];
      write++;
    }
  }

  return write;
}

// Tests
const a1 = [3, 2, 2, 3];
const k1 = removeElement(a1, 3);
assert.equal(k1, 2);
assert.deepStrictEqual(a1.slice(0, k1).sort((a, b) => a - b), [2, 2]);

const a2 = [0, 1, 2, 2, 3, 0, 4, 2];
const k2 = removeElement(a2, 2);
assert.equal(k2, 5);
assert.deepStrictEqual(a2.slice(0, k2).sort((a, b) => a - b), [0, 0, 1, 3, 4]);

assert.equal(removeElement([], 1), 0);
assert.equal(removeElement([4, 4], 4), 0);

console.log('remove-element.js: all tests passed');
