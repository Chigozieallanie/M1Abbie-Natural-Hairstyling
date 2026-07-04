import React, { createContext, useContext, useState } from 'react';

// NOTE: This is a frontend-only mock so the signup/login flow can be built
// and tested before a real backend exists. "Users" live in localStorage
// instead of a database, and the verification code is generated in the
// browser instead of being sent by email/SMS. Swap registerUser/verifyUser/
// loginUser for real API calls once the backend is ready — the component
// code in SignUp.jsx and Login.jsx won't need to change shape.

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

function getUsers() {
  try {
    const stored = localStorage.getItem('miabbie_users');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem('miabbie_users', JSON.stringify(users));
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

  const registerUser = (email, phone) => {
    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    users.push({ email, phone, verified: false });
    saveUsers(users);
    return { success: true };
  };

  const verifyUser = (email) => {
    const users = getUsers().map((u) =>
      u.email === email ? { ...u, verified: true } : u
    );
    saveUsers(users);
  };

  const loginUser = (email) => {
    const user = getUsers().find((u) => u.email === email);
    if (!user) {
      return { success: false, message: 'No account found with this email. Please sign up first.' };
    }
    if (!user.verified) {
      return { success: false, message: 'Please verify your email before logging in.' };
    }
    setCurrentUser(user);
    localStorage.setItem('miabbie_current_user', JSON.stringify(user));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('miabbie_current_user');
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, registerUser, verifyUser, loginUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
