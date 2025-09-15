'use client';

import { useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name?: string;
  role: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      // In a real implementation, you would verify the token with the server
      // For now, we'll just check if the token cookie exists
      const cookies = document.cookie.split(';');
      const authCookie = cookies.find(cookie => cookie.trim().startsWith('auth-token='));
      
      if (authCookie) {
        const token = authCookie.split('=')[1];
        if (token) {
          try {
            // Decode the token (in production, verify with server)
            const decoded = JSON.parse(atob(token));
            
            // Check if token is expired
            const now = Date.now();
            const tokenAge = now - decoded.timestamp;
            const maxAge = 24 * 60 * 60 * 1000; // 24 hours

            if (tokenAge < maxAge) {
              setUser({
                id: decoded.userId,
                email: decoded.email,
                name: decoded.name,
                role: decoded.role,
              });
            }
          } catch (error) {
            // Invalid token
            console.error('Invalid auth token:', error);
          }
        }
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
      });
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isAdmin = user?.role === 'admin';

  return {
    user,
    isLoading,
    isAdmin,
    login,
    logout,
    checkAuth,
  };
}