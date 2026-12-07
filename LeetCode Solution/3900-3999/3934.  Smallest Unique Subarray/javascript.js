/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestUniqueSubarray = function(nums) {
    const n = nums.length;

    // Two independent polynomial rolling hashes to prevent collisions
    const BASE1 = 100003n;
    const MOD1 = 1000000007n;

    const BASE2 = 100019n;
    const MOD2 = 1000000009n;

    // Precompute powers of BASE1 and BASE2 up to n
    const pow1 = new Array(n + 1).fill(1n);
    const pow2 = new Array(n + 1).fill(1n);

    for (let i = 1; i <= n; i++) {
        pow1[i] = (pow1[i - 1] * BASE1) % MOD1;
        pow2[i] = (pow2[i - 1] * BASE2) % MOD2;
    }

    // Precompute prefix hashes so any subarray [l..r] can be hashed in O(1)
    const pref1 = new Array(n + 1).fill(0n);
    const pref2 = new Array(n + 1).fill(0n);

    for (let i = 0; i < n; i++) {
        const val = BigInt(nums[i]);
        pref1[i + 1] = (pref1[i] * BASE1 + val) % MOD1;
        pref2[i + 1] = (pref2[i] * BASE2 + val) % MOD2;
    }

    // Returns combined hash key for subarray nums[l ... r] (inclusive)
    function getSubarrayKey(l, r) {
        const len = r - l + 1;

        let h1 = (pref1[r + 1] - (pref1[l] * pow1[len]) % MOD1) % MOD1;
        if (h1 < 0n) h1 += MOD1;

        let h2 = (pref2[r + 1] - (pref2[l] * pow2[len]) % MOD2) % MOD2;
        if (h2 < 0n) h2 += MOD2;

        return `${h1}#${h2}`;
    }

    // Checks whether at least one subarray of exact length `len` appears once
    function hasUniqueOfLength(len) {
        const freq = new Map();

        for (let start = 0; start + len - 1 < n; start++) {
            const end = start + len - 1;
            const key = getSubarrayKey(start, end);
            freq.set(key, (freq.get(key) || 0) + 1);
        }

        for (const count of freq.values()) {
            if (count === 1) {
                return true;
            }
        }

        return false;
    }

    let low = 1;
    let high = n;
    let ans = n;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (hasUniqueOfLength(mid)) {
            ans = mid;
            high = mid - 1; // Try to find a smaller valid length
        } else {
            low = mid + 1;  // Need a larger length
        }
    }

    return ans;
};
