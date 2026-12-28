import { createContext, useContext, useEffect, useState } from 'react';
import { api, setOnExpired } from '../api/client.js';

const STORAGE_KEY = 'session';
const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}


function getSavedSession() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getSavedSession);

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setSession(null);
  }

  
  async function authenticate(mode, body) {
    const newSession = await api(`/auth/${mode}`, { method: 'POST', body });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSession));
    setSession(newSession);
  }

  
  useEffect(() => {
    return setOnExpired(logout);
  }, []);

  const value = {
    user: session?.user,
    authenticate,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}