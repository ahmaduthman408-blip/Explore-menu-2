import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { fetchApi } from '../lib/api';

interface User {
  id: string;
  root: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('explore_menu_admin');
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  const login = async (password: string) => {
    try {
      const data = await fetchApi('/login', {
        method: 'POST',
        body: JSON.stringify({ password })
      });
      if (data.success) {
        setUser(data.user);
        localStorage.setItem('explore_menu_admin', JSON.stringify(data.user));
      }
    } catch (e: any) {
      throw new Error(e.message || 'Login failed');
    }
  };

  const signOut = async () => {
    setUser(null);
    localStorage.removeItem('explore_menu_admin');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
