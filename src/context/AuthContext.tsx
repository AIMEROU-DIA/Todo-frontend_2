import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  name?: string;
  username?: string;
  email?: string;
  [key: string]: any; // Pour d'autres propriétés éventuelles
}

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Fonction pour décoder le JWT et extraire les infos utilisateur
  const getUserFromToken = (token: string): User | null => {
    try {
      // Décoder le payload du JWT (partie du milieu)
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      
      const payload = JSON.parse(jsonPayload);
      console.log('JWT Payload:', payload); // Debug log
      
      // Extraire les informations utilisateur du payload
      return {
        name: payload.name || payload.fullName,
        username: payload.username || payload.sub || payload.user,
        email: payload.email,
        id: payload.id || payload.userId,
        // Ajoutez d'autres champs selon votre JWT
      };
    } catch (error) {
      console.error('Erreur lors du décodage du token:', error);
      return null;
    }
  };

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    console.log('AuthContext: Loading saved token:', savedToken); // Debug log
    
    if (savedToken) {
      const userData = getUserFromToken(savedToken);
      setToken(savedToken);
      setUser(userData);
      setIsAuthenticated(true);
      console.log('Utilisateur connecté:', userData); // Debug log
    }
  }, []);

  const login = (newToken: string) => {
    console.log('AuthContext: Logging in with token:', newToken); // Debug log
    
    const userData = getUserFromToken(newToken);
    
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(userData);
    setIsAuthenticated(true);
    
    console.log('Utilisateur connecté:', userData); // Debug log
  };

  const logout = () => {
    console.log('AuthContext: Logging out'); // Debug log
    
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, token, user, login, logout }}>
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