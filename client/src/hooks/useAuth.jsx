import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { setAuthToken } from '../services/api';

const AUTH_KEY = 'dealfinder:auth';
const AuthContext = createContext(null);

const readStoredAuth = () => {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
  } catch (error) {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(readStoredAuth);
  const [loading, setLoading] = useState(Boolean(readStoredAuth()?.token));

  useEffect(() => {
    setAuthToken(auth?.token);

    if (!auth?.token) {
      setLoading(false);
      return;
    }

    let active = true;

    authService
      .getMe()
      .then((user) => {
        if (!active) return;

        setAuth((current) => {
          const next = { ...current, user };
          localStorage.setItem(AUTH_KEY, JSON.stringify(next));
          return next;
        });
      })
      .catch(() => {
        if (!active) return;
        localStorage.removeItem(AUTH_KEY);
        setAuth(null);
        setAuthToken(null);
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [auth?.token]);

  const persistAuth = (session) => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    setAuthToken(session.token);
    setAuth(session);
  };

  const login = async (credentials) => {
    const session = await authService.login(credentials);
    persistAuth(session);
    return session;
  };

  const register = async (payload) => {
    const session = await authService.register(payload);
    persistAuth(session);
    return session;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setAuthToken(null);
    setAuth(null);
  };

  const value = useMemo(
    () => ({
      user: auth?.user || null,
      token: auth?.token || null,
      isAuthenticated: Boolean(auth?.token),
      loading,
      login,
      logout,
      register
    }),
    [auth, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const value = useContext(AuthContext);

  if (!value) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return value;
};
