/**
 * Phone number utilities
 */

/**
 * Formats digits into a readable string.
 * BUG FIX: Changed slice(3, 7) to slice(3) to capture the
 * full length of 10-digit numbers.
 */
export function formatNumber (number) {
  if (number === '0') return '0 (Operator)'

  if (number.length === 7) {
    // Standard 7-digit: 555-XXXX
    return `555-${number.slice(3)}`
  }

  if (number.length === 10) {
    // Standard 10-digit: XXX-XXXXXXX
    return `${number.slice(0, 3)}-${number.slice(3)}`
  }

  return number
}

/**
 * Removes all non-digit characters from a string.
 */
export function normalizeNumber (number) {
  return number.replace(/\D/g, '')
}

/**
 * Validates if a number is dialable (Operator or 7-10 digits).
 */
export function isValidNumber (number) {
  const normalized = normalizeNumber(number)
  return normalized === '0' || (normalized.length >= 7 && normalized.length <= 10)
}

/**
 * Converts phone letters to their corresponding digits (T9 style).
 * Used for dialing mnemonic numbers like 555-HELP.
 */
export function parseLetters (text) {
  const letterMap = {
    A: '2',
    B: '2',
    C: '2',
    D: '3',
    E: '3',
    F: '3',
    G: '4',
    H: '4',
    I: '4',
    J: '5',
    K: '5',
    L: '5',
    M: '6',
    N: '6',
    O: '6',
    P: '7',
    Q: '7',
    R: '7',
    S: '7',
    T: '8',
    U: '8',
    V: '8',
    W: '9',
    X: '9',
    Y: '9',
    Z: '9'
  }

  return text
    .toUpperCase()
    .split('')
    .map(char => letterMap[char] || char)
    .join('')
}
