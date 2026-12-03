/**
 * Problem: Longest Consecutive Sequence (LeetCode #128)
 * Topic: Arrays & Hashing
 * Difficulty: Medium
 *
 * Given an unsorted array of integers `nums`, return the length of the longest
 * consecutive elements sequence in O(n) time.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

const assert = require('node:assert/strict');

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestConsecutive(nums) {
  if (nums.length === 0) return 0;

  const numSet = new Set(nums);
  let best = 0;

  for (const num of numSet) {
    // Only start counting at the beginning of a sequence.
    if (!numSet.has(num - 1)) {
      let current = num;
      let length = 1;

      while (numSet.has(current + 1)) {
        current++;
        length++;
      }

      if (length > best) {
        best = length;
      }
    }
  }

  return best;
}

// Tests
assert.equal(longestConsecutive([100, 4, 200, 1, 3, 2]), 4);
assert.equal(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9);
assert.equal(longestConsecutive([1, 2, 0, 1]), 3);
assert.equal(longestConsecutive([-2, -1, 0, 5]), 3);
assert.equal(longestConsecutive([]), 0);
assert.equal(longestConsecutive([7]), 1);

console.log('longest-consecutive-sequence.js: all tests passed');
