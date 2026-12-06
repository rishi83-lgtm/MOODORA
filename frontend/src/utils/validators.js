const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Requirement 9: client-side form checks complement (and never replace) server-side validation.
export function validateAuthForm(mode, values) {
  const errors = {};

  if (mode === "signup" && values.name.trim().length < 2) {
    errors.name = "Enter your full name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.password.length < 8) {
    errors.password = "Use at least 8 characters for your password.";
  }
  if (mode === "signup" && values.password !== values.confirmPassword) {
    errors.confirmPassword = "Your passwords do not match.";
  }
  return errors;
}
