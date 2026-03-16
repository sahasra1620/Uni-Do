import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  // Read persisted token on mount
  useEffect(() => {
    const stored = localStorage.getItem('uni_do_token');
    if (stored) {
      try {
        const storedUser = localStorage.getItem('uni_do_user');
        setToken(stored);
        setUser(storedUser ? JSON.parse(storedUser) : null);
      } catch {
        localStorage.removeItem('uni_do_token');
        localStorage.removeItem('uni_do_user');
      }
    }
  }, []);

  const login = (newToken, newUser) => {
    localStorage.setItem('uni_do_token', newToken);
    localStorage.setItem('uni_do_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('uni_do_token');
    localStorage.removeItem('uni_do_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;
