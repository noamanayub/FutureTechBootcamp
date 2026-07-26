import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin, token } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Basic synchronous check first, then wait for auth state
    if (token === null) {
      setLocation('/login');
      return;
    }
    
    if (isAuthenticated === false && token === null) {
      setLocation('/login');
    } else if (isAuthenticated && requireAdmin && !isAdmin) {
      setLocation('/');
    }
  }, [isAuthenticated, requireAdmin, isAdmin, setLocation, token]);

  if (!isAuthenticated || (requireAdmin && !isAdmin)) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return <>{children}</>;
}