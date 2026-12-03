/**
 * Problem: Second Largest Element in an Array
 * Topic: Arrays & Hashing
 * Difficulty: Easy
 *
 * Given an array of numbers `nums`, return the second largest distinct element.
 * If fewer than two distinct elements exist, return `null`.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

const assert = require('node:assert/strict');

/**
 * @param {number[]} nums
 * @return {number | null}
 */
function secondLargest(nums) {
  let largest = -Infinity;
  let second = -Infinity;

  for (const num of nums) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num > second && num < largest) {
      second = num;
    }
  }

  return second === -Infinity ? null : second;
}

// Tests
assert.equal(secondLargest([12, 35, 1, 10, 34, 1]), 34);
assert.equal(secondLargest([10, 5, 10]), 5);
assert.equal(secondLargest([10, 10, 10]), null);
assert.equal(secondLargest([42]), null);
assert.equal(secondLargest([]), null);
assert.equal(secondLargest([-10, -3, -20, -3]), -10);

console.log('second-largest-element.js: all tests passed');
