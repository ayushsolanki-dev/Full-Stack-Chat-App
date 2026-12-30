import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const load = () => {
  try { return JSON.parse(localStorage.getItem('session')); } catch { return null; }
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(load);
  const login = (data) => { localStorage.setItem('session', JSON.stringify(data)); setSession(data); };
  const logout = () => { localStorage.removeItem('session'); setSession(null); };
  return <AuthContext.Provider value={{ session, login, logout }}>{children}</AuthContext.Provider>;
}
