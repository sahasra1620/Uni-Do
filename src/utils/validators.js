/**
 * Returns true if the string is non-empty and not whitespace-only.
 */
export function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Returns true if the email matches a basic valid email pattern.
 */
export function isValidEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Returns true if password and confirmPassword are identical.
 */
export function passwordsMatch(password, confirmPassword) {
  return password === confirmPassword;
}

/**
 * Validates the login form fields.
 * Returns { valid: true } or { valid: false, error: string }
 */
export function validateLoginForm({ username, password }) {
  if (!isNonEmptyString(username)) {
    return { valid: false, error: "Username is required." };
  }
  if (!isNonEmptyString(password)) {
    return { valid: false, error: "Password is required." };
  }
  return { valid: true };
}

/**
 * Validates the registration form fields.
 * Returns { valid: true } or { valid: false, error: string }
 */
export function validateRegisterForm({ username, email, password, confirmPassword }) {
  if (!isNonEmptyString(username)) {
    return { valid: false, error: "Username is required." };
  }
  if (!isNonEmptyString(email)) {
    return { valid: false, error: "Email is required." };
  }
  if (!isValidEmail(email)) {
    return { valid: false, error: "Please enter a valid email address." };
  }
  if (!isNonEmptyString(password)) {
    return { valid: false, error: "Password is required." };
  }
  if (!isNonEmptyString(confirmPassword)) {
    return { valid: false, error: "Please confirm your password." };
  }
  if (!passwordsMatch(password, confirmPassword)) {
    return { valid: false, error: "Passwords do not match." };
  }
  return { valid: true };
}
