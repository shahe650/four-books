/**
 * Returns a comma-separated sequence where each group of four numbers
 * moves its first number to the end.
 * Used for printing double-sided split pages. Command line:
 * node PageNumbers.js
 *
 * @param {number} n - The last number to include.
 * @returns {string}
 */
function PageNumbers(n) {
  if (!Number.isInteger(n) || n < 1) {
    return '';
  }

  const numbers = [];

  for (let start = 1; start <= n; start += 4) {
    const end = Math.min(start + 3, n);

    for (let number = start + 1; number <= end; number++) {
      numbers.push(number);
    }

    if (end - start + 1 === 4) {
      numbers.push(start);
    }
  }

  return numbers.join(',');
}

console.log(PageNumbers(48));
