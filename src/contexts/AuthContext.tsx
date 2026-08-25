import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminUser {
  email: string;
  role: string;
  name?: string;
}

interface AuthContextType {
  user: AdminUser | null;
  session: { user: AdminUser; token: string } | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  token: null,
  isAuthenticated: false,
  loading: true,
  login: async () => ({ success: false }),
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check stored token on initial mount
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('modi_admin_token');
      const storedUser = localStorage.getItem('modi_admin_user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.warn('[AuthContext] Failed to read stored session:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        return { success: false, error: data.error || 'Invalid credentials' };
      }

      const adminUser: AdminUser = data.user || { email, role: 'admin', name: 'PharmaAdmin' };
      const authToken: string = data.token;

      setUser(adminUser);
      setToken(authToken);

      localStorage.setItem('modi_admin_token', authToken);
      localStorage.setItem('modi_admin_user', JSON.stringify(adminUser));

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Connection error. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('modi_admin_token');
    localStorage.removeItem('modi_admin_user');
    // Clear cookie
    document.cookie = 'admin_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
  };

  const session = user && token ? { user, token } : null;
  const isAuthenticated = Boolean(user && token);

  return (
    <AuthContext.Provider value={{ user, session, token, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
