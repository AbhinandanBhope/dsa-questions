/**
 * Problem: Merge Sorted Array (LeetCode #88)
 * Topic: Two Pointers
 * Difficulty: Easy
 *
 * Given two sorted integer arrays `nums1` (length `m + n`) and `nums2` (length `n`),
 * merge `nums2` into `nums1` in-place in non-decreasing order.
 *
 * Time Complexity: O(m + n)
 * Space Complexity: O(1)
 */

const assert = require('node:assert/strict');

/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {number[]}
 */
function mergeSortedArray(nums1, m, nums2, n) {
  let i = m - 1;
  let j = n - 1;
  let write = m + n - 1;

  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[write] = nums1[i];
      i--;
    } else {
      nums1[write] = nums2[j];
      j--;
    }
    write--;
  }

  return nums1;
}

// Tests
assert.deepStrictEqual(
  mergeSortedArray([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3),
  [1, 2, 2, 3, 5, 6]
);
assert.deepStrictEqual(mergeSortedArray([1], 1, [], 0), [1]);
assert.deepStrictEqual(mergeSortedArray([0], 0, [1], 1), [1]);
assert.deepStrictEqual(
  mergeSortedArray([4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3),
  [1, 2, 3, 4, 5, 6]
);

console.log('merge-sorted-array.js: all tests passed');
