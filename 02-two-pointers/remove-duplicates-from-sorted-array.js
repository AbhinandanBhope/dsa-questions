/**
 * Problem: Remove Duplicates from Sorted Array (LeetCode #26)
 * Topic: Two Pointers
 * Difficulty: Easy
 *
 * Given a sorted integer array `nums`, remove the duplicates in-place such that
 * each unique element appears only once and return the number of unique elements `k`.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

const assert = require('node:assert/strict');

/**
 * @param {number[]} nums
 * @return {number}
 */
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;

  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[write - 1]) {
      nums[write] = nums[read];
      write++;
    }
  }

  return write;
}

// Tests
const a1 = [1, 1, 2];
assert.equal(removeDuplicates(a1), 2);
assert.deepStrictEqual(a1.slice(0, 2), [1, 2]);

const a2 = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
assert.equal(removeDuplicates(a2), 5);
assert.deepStrictEqual(a2.slice(0, 5), [0, 1, 2, 3, 4]);

assert.equal(removeDuplicates([]), 0);
assert.equal(removeDuplicates([7]), 1);

console.log('remove-duplicates-from-sorted-array.js: all tests passed');
