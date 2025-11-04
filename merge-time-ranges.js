/**
 * ============================================================
 *  Merge Discontinuous Time Ranges - SDE Assignment (Nov 2025)
 *  Author: Praveen Narwar
 *  Company: SaralWeb
 * ============================================================
 *
 *  This single file contains:
 *   ✅ mergeTimeRanges function implementation
 *   ✅ Example test cases
 *
 *  To Run:
 *   1. Install Node.js (if not already)
 *   2. Save this file as merge-time-ranges.js
 *   3. Run in terminal:
 *        node merge-time-ranges.js
 *
 * ============================================================
 */

/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Step 1: Sort ranges by their start time
  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [currentStart, currentEnd] = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];

    // Merge overlapping or close ranges within threshold
    if (nextStart <= currentEnd + threshold) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      // Gap larger than threshold → push current range
      merged.push([currentStart, currentEnd]);
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }

  // Push the last merged range
  merged.push([currentStart, currentEnd]);

  return merged;
};

// ============================================================
// Example Test Cases
// ============================================================

console.log("🧪 Example 1:");
const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500],
];
console.log(mergeTimeRanges(ranges1, 200));
// Expected: [ [1000, 2000], [2500, 4100], [8000, 9500] ]

console.log("\n🧪 Example 2:");
const ranges2 = [
  [0, 10],
  [15, 20],
  [25, 30],
];
console.log(mergeTimeRanges(ranges2, 4));
// Expected: [ [0, 10], [15, 20], [25, 30] ]

console.log("\n🧪 Example 3:");
const ranges3 = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35],
];
console.log(mergeTimeRanges(ranges3, 3));
// Expected: [ [0, 35] ]
