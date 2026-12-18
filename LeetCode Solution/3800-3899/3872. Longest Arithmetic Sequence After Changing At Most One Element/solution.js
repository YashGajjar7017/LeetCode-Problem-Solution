/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const n = nums.length;
    if (n <= 2) return n;

    // left[i]: length of longest arithmetic subarray ending at index i
    const left = new Array(n).fill(1);
    left[1] = 2;
    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
            left[i] = left[i - 1] + 1;
        } else {
            left[i] = 2;
        }
    }

    // right[i]: length of longest arithmetic subarray starting at index i
    const right = new Array(n).fill(1);
    right[n - 2] = 2;
    for (let i = n - 3; i >= 0; i--) {
        if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        } else {
            right[i] = 2;
        }
    }

    // Baseline: maximum arithmetic subarray length with 0 changes
    let ans = 2;
    for (let i = 0; i < n; i++) {
        if (left[i] > ans) ans = left[i];
        if (right[i] > ans) ans = right[i];
    }

    // Try modifying a single element at index i
    for (let i = 0; i < n; i++) {
        // Extend a right run backward by changing nums[i]
        if (i + 1 < n) {
            ans = Math.max(ans, right[i + 1] + 1);
        }

        // Extend a left run forward by changing nums[i]
        if (i - 1 >= 0) {
            ans = Math.max(ans, left[i - 1] + 1);
        }

        // Bridge nums[i - 1] and nums[i + 1] by replacing nums[i]
        if (i - 1 >= 0 && i + 1 < n) {
            const diff = nums[i + 1] - nums[i - 1];
            if (diff % 2 === 0) {
                const step = diff / 2;

                // Left side length using `step` ending at i - 1
                let leftLen = 2;
                if (i - 2 >= 0 && nums[i - 1] - nums[i - 2] === step) {
                    leftLen = left[i - 1] + 1;
                }

                // Right side length using `step` starting at i + 1
                let rightLen = 2;
                if (i + 2 < n && nums[i + 2] - nums[i + 1] === step) {
                    rightLen = right[i + 1] + 1;
                }

                // Total length = leftLen + rightLen - 1 (new nums[i] is shared)
                ans = Math.max(ans, leftLen + rightLen - 1);
            }
        }
    }

    return ans;
};
