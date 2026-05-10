import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [role, setRole]       = useState(null);  // 'admin' | 'vendor'
  const [token, setToken]     = useState(localStorage.getItem('bb_token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      const saved = localStorage.getItem('bb_user');
      if (saved) {
        const u = JSON.parse(saved);
        setUser(u);
        setRole(u.role === 'Vendor' ? 'vendor' : 'admin');
      }
    }
  }, [token]);

  const login = async (phone, otp, name) => {
    setLoading(true);
    try {
      // MOCK for demo - replace with: const res = await authAPI.verifyOtp(phone, otp, name);
      const mockUser = phone === '9999999999'
        ? { id: 1, name: 'Super Admin',  phone, role: 'SuperAdmin', email: 'admin@babai.com' }
        : { id: 2, name: 'Vendor Owner', phone, role: 'Vendor',     email: 'vendor@babai.com' };
      const mockToken = 'mock-jwt-' + Date.now();
      localStorage.setItem('bb_token', mockToken);
      localStorage.setItem('bb_user', JSON.stringify(mockUser));
      setToken(mockToken);
      setUser(mockUser);
      setRole(mockUser.role === 'Vendor' ? 'vendor' : 'admin');
      return mockUser;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('bb_token');
    localStorage.removeItem('bb_user');
    setToken(null);
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, token, loading, login, logout, isAuth: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
