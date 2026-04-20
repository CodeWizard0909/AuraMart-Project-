

/**
 * Tax calculator — computes tax at given rate (default 8%)
 * @param {number} subtotal
 * @param {number} rate
 * @returns {number}
 */
export const calculateTax = (subtotal, rate = 0.08) => {
  return Math.round(subtotal * rate * 100) / 100;
};

/**
 * Shipping calculator — free above $100, else $9.99
 * @param {number} subtotal
 * @returns {number}
 */
export const calculateShipping = (subtotal) => {
  if (subtotal <= 0) return 0;
  return subtotal >= 100 ? 0 : 9.99;
};

/**
 * Truncate text to a given length
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export const truncateText = (text, maxLength = 40) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '…';
};

/**
 * Generate rating display helpers
 * @param {number} rate  — e.g. 3.7
 * @returns {{ full: number, half: boolean, empty: number }}
 */
export const getRatingStars = (rate) => {
  const full = Math.floor(rate);
  const half = rate - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return { full, half, empty };
};

/**
 * Capitalize first letter
 * @param {string} str
 * @returns {string}
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Generate a simulated stock status from product id
 * @param {number} id
 * @returns {{ inStock: boolean, count: number }}
 */
export const getStockStatus = (id) => {
  const count = ((id * 7 + 3) % 50) + 1;
  return { inStock: count > 5, count };
};
