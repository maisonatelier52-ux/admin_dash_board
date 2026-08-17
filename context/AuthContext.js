'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authApi } from '../apis/adminApi';
import { getToken, getStoredAdmin, setSession, clearSession } from '../lib/adminSession';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  // "loading" = we haven't finished checking whether a stored session is
  // still valid yet. Everything that depends on auth state should wait for
  // this to go false before deciding what to render.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const token = getToken();
      if (!token) {
        setLoading(false);
        return;
      }
      // Show the cached profile immediately for a snappy UI, then confirm
      // the token is still valid against the API in the background.
      setAdmin(getStoredAdmin());
      try {
        const res = await authApi.me();
        setAdmin(res.data);
      } catch {
        clearSession();
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    }
    restoreSession();
  }, []);

  const login = useCallback(async (email, password) => {
    const res = await authApi.login(email, password);
    const { token, admin: adminProfile } = res.data;
    setSession(token, adminProfile);
    setAdmin(adminProfile);
    return adminProfile;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // ignore network errors on logout — we clear the local session regardless
    }
    clearSession();
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider value={{ admin, loading, isAuthenticated: !!admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
