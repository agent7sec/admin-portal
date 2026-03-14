import type { AuthProvider } from 'react-admin';

export const authProvider: AuthProvider = {
  login: async () => {
    // Mock login for local testing
    localStorage.setItem('auth', 'true');
    return Promise.resolve();
  },
  logout: async () => {
    localStorage.removeItem('auth');
    return Promise.resolve();
  },
  checkError: async (error) => {
    if (error.status === 401 || error.status === 403) {
      localStorage.removeItem('auth');
      return Promise.reject();
    }
    return Promise.resolve();
  },
  checkAuth: async () => {
    return localStorage.getItem('auth') ? Promise.resolve() : Promise.reject();
  },
  getPermissions: async () => Promise.resolve(),
  getIdentity: async () => {
    return Promise.resolve({
      id: 'admin',
      fullName: 'Local Admin',
    });
  }
},
};

function getErrorMessage(error: any): string {
  switch (error.name) {
    case 'UserNotConfirmedException':
      return 'Please check your email for a confirmation link.';
    case 'UserNotFoundException':
    case 'NotAuthorizedException':
      return 'Invalid username or password.';
    case 'TooManyFailedAttemptsException':
      return 'Too many failed attempts. Please try again later.';
    case 'PasswordResetRequiredException':
      return 'Password reset required. Please check your email.';
    case 'UserNotInGroupException':
      return 'Access denied. Administrator privileges required.';
    case 'NetworkError':
      return 'Network error. Please check your connection and try again.';
    default:
      return error.message || 'Login failed. Please try again.';
  }
}
