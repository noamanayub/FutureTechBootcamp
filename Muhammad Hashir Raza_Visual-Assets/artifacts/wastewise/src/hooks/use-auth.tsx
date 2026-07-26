import { useState, useEffect, useCallback } from 'react';
import { useGetMe } from '@workspace/api-client-react';
import { useLocation } from 'wouter';
import { User } from '@workspace/api-client-react/src/generated/api.schemas';

export function useAuth() {
  const [token, setTokenState] = useState<string | null>(() => {
    return typeof window !== 'undefined' ? localStorage.getItem('ww_token') : null;
  });
  
  const [user, setUserState] = useState<User | null>(() => {
    if (typeof window === 'undefined') return null;
    const storedUser = localStorage.getItem('ww_user');
    if (storedUser) {
      try {
        return JSON.parse(storedUser) as User;
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [, setLocation] = useLocation();

  const { data: serverUser, isError } = useGetMe({
    query: {
      enabled: !!token,
      retry: false,
    }
  });

  useEffect(() => {
    if (serverUser) {
      setUserState(serverUser);
      localStorage.setItem('ww_user', JSON.stringify(serverUser));
    }
  }, [serverUser]);

  useEffect(() => {
    if (isError) {
      // Token is likely invalid
      logout();
    }
  }, [isError]);

  const login = useCallback((newToken: string, newUser: User) => {
    localStorage.setItem('ww_token', newToken);
    localStorage.setItem('ww_user', JSON.stringify(newUser));
    setTokenState(newToken);
    setUserState(newUser);
    setLocation('/dashboard');
  }, [setLocation]);

  const logout = useCallback(() => {
    localStorage.removeItem('ww_token');
    localStorage.removeItem('ww_user');
    setTokenState(null);
    setUserState(null);
    setLocation('/');
  }, [setLocation]);

  return {
    user,
    token,
    isAuthenticated: !!token && !!user,
    isAdmin: user?.role === 'admin',
    isStaff: user?.role === 'staff',
    login,
    logout
  };
}