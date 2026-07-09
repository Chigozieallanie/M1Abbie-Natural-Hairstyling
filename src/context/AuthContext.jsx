import React, { createContext, useContext, useState } from 'react';

// In development, this is a relative path — Vite's dev server proxy
// (configured in vite.config.js) forwards it to your local Django server
// at localhost:8000, so no CORS setup is needed locally.
//
// In production, there's no Vite dev server to do that forwarding, so this
// needs to point directly at wherever your Django backend is actually
// deployed (e.g. Render/Railway). Update the string below once that
// happens — everything else in this file stays the same.
const API_BASE = import.meta.env.DEV
  ? '/api/auth'
  : 'https://your-deployed-backend.com/api/auth';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('miabbie_current_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const registerUser = async (email, phone) => {
    try {
      const res = await fetch(`${API_BASE}/signup/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone }),
      });
      const data = await res.json();

      if (!res.ok) {
        // Django returns errors keyed by field, e.g. { email: ["..."] }
        const message =
          data.email?.[0] || data.phone?.[0] || data.detail || 'Something went wrong. Please try again.';
        return { success: false, message };
      }

      return { success: true };
    } catch {
      return { success: false, message: 'Could not reach the server. Is the backend running?' };
    }
  };

  const verifyUser = async (email, code) => {
    try {
      const res = await fetch(`${API_BASE}/verify/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code }),
      });
      const data = await res.json();

      if (!res.ok) {
        return { success: false, message: data.error || 'Verification failed. Please try again.' };
      }

      return { success: true };
    } catch {
      return { success: false, message: 'Could not reach the server. Is the backend running?' };
    }
  };

  const loginUser = async (email) => {
    try {
      const res = await fetch(`${API_BASE}/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        return { success: false, message: data.error || 'Login failed. Please try again.' };
      }

      // Store JWT tokens for future authenticated requests, and the user
      // for the "who's logged in" UI state (Header, etc.)
      localStorage.setItem('miabbie_access_token', data.access);
      localStorage.setItem('miabbie_refresh_token', data.refresh);
      localStorage.setItem('miabbie_current_user', JSON.stringify(data.user));

      setCurrentUser(data.user);
      return { success: true };
    } catch {
      return { success: false, message: 'Could not reach the server. Is the backend running?' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('miabbie_current_user');
    localStorage.removeItem('miabbie_access_token');
    localStorage.removeItem('miabbie_refresh_token');
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, registerUser, verifyUser, loginUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
