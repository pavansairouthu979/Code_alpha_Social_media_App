const auth = {
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  getToken: () => {
    return localStorage.getItem('token');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    try {
      return userStr ? JSON.parse(userStr) : null;
    } catch (e) {
      return null;
    }
  },

  setUserSession: (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },

  updateCurrentUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  // Validate token against server — clears stale token (e.g. after DB re-seed)
  validateAndRequireAuth: async () => {
    if (!auth.isAuthenticated()) {
      window.location.href = '/login';
      return false;
    }
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
      });
      if (!res.ok) {
        // Token is invalid — clear and redirect
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login?expired=true';
        return false;
      }
      // Refresh user object from server
      const data = await res.json();
      if (data.data) {
        localStorage.setItem('user', JSON.stringify(data.data));
      }
      return true;
    } catch {
      // Network error — allow page to load (will fail gracefully)
      return true;
    }
  },

  requireAuth: () => {
    if (!auth.isAuthenticated()) {
      window.location.href = '/login';
      return false;
    }
    return true;
  },

  redirectIfAuthenticated: () => {
    if (auth.isAuthenticated()) {
      window.location.href = '/feed';
      return true;
    }
    return false;
  }
};

// Export to global scope
window.auth = auth;
