// Password rules for new accounts. The Register form runs the same checks
// (sovereign-app/src/lib/authValidation.js) so people get instant feedback, but
// this copy is the one that counts, since requests can skip the form entirely.
export const MIN_PASSWORD = 8;
export const MAX_PASSWORD = 128;

// Passwords that meet the letter-and-number rule but are among the first ones
// attackers try. Compared without regard to capitalization.
const COMMON_PASSWORDS = new Set([
  "password1", "password12", "password123", "passw0rd", "p@ssw0rd",
  "qwerty123", "qwerty12", "1q2w3e4r", "1qaz2wsx", "abc12345",
  "abcd1234", "abc123456", "iloveyou1", "letmein1", "welcome1",
  "welcome123", "admin123", "sunshine1", "football1", "monkey123",
]);

// Returns a message describing the first problem, or null if the password is acceptable.
export function passwordProblem(password) {
  if (password.length < MIN_PASSWORD) return `Passwords need at least ${MIN_PASSWORD} characters.`;
  if (password.length > MAX_PASSWORD) return `Passwords can't be longer than ${MAX_PASSWORD} characters.`;
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return "Passwords need at least one letter and one number.";
  }
  if (COMMON_PASSWORDS.has(password.toLowerCase())) {
    return "That password is too common. Please choose something harder to guess.";
  }
  return null;
}
