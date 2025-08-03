/**
 * Maps Firebase authentication error codes to user-friendly messages
 *
 * @param errorCode {string} - The error code from Firebase authentication
 * @returns {string} A user-friendly error message
 */
export const getAuthErrorMessage = (errorCode: string): string => {
  switch (errorCode) {
    // Sign in errors
    case 'auth/user-not-found':
      return 'No account found with this email address. Please check your email or sign up for a new account.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/missing-password':
      return 'Please enter a password.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact support for assistance.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again after a few minutes.';
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check your credentials and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and try again.';
    
    // Sign up errors
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please try signing in instead.';
    case 'auth/weak-password':
      return 'Password is too weak. Please choose a stronger password with at least 6 characters.';
    case 'auth/operation-not-allowed':
      return 'Email/password accounts are not enabled. Please contact support.';
    
    // General errors
    case 'auth/requires-recent-login':
      return 'Please sign in again to continue.';
    case 'auth/quota-exceeded':
      return 'Service temporarily unavailable. Please try again later.';
    case 'auth/app-deleted':
      return 'Service is currently unavailable. Please try again later.';
    case 'auth/expired-action-code':
      return 'This link has expired. Please request a new one.';
    case 'auth/invalid-action-code':
      return 'Invalid or expired link. Please request a new one.';
    
    // Default fallback
    default:
      return 'An unexpected error occurred. Please try again or contact support if the problem persists.';
  }
};

/**
 * Extracts error code from Firebase error and returns user-friendly message
 * 
 * @param error {any} - The error object from Firebase authentication
 * @returns {string} A user-friendly error message
 */
export const handleAuthError = (error: any): string => {
  if (error?.code) {
    return getAuthErrorMessage(error.code);
  }
  
  // Fallback for errors without codes
  if (error?.message) {
    return `Authentication failed: ${error.message}`;
  }
  
  return 'An unexpected error occurred. Please try again.';
};
