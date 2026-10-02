import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('iti_token');
    if (!token) {
      setReady(true);
      return;
    }

    api('/user')
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('iti_token');
        setUser(null);
      })
      .finally(() => setReady(true));
  }, []);

  const value = useMemo(() => ({
    user,
    ready,
    login(token, nextUser) {
      localStorage.setItem('iti_token', token);
      setUser(nextUser);
    },
    async logout() {
      try {
        await api('/logout', { method: 'POST' });
      } catch {
        // The token is cleared locally either way.
      }
      localStorage.removeItem('iti_token');
      setUser(null);
    },
  }), [user, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
