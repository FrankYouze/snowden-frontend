import React, { createContext, useContext, useState, useEffect } from 'react';
import axios, { AxiosInstance } from 'axios';

// Define User interface - replace with your actual user type
interface User {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  labs_completed: number; // Example property for completed labs
  xps: number; // Example property for XP points
  // Add other user properties as needed
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithGitHub: () => Promise<void>;
  handleOAuthCallback: (provider: string, code: string, state: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  const api: AxiosInstance = axios.create({
    baseURL: 'http://localhost:8000',
  });

  // Add token to requests
  api.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Handle token expiry
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        logout();
      }
      return Promise.reject(error);
    }
  );

  useEffect(() => {
    if (token) {
      getCurrentUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const getCurrentUser = async (): Promise<void> => {
    try {
      const response = await api.get<User>('/auth/me');
      // setUser(response.data);
      console.log('Current user:', response.data);
    } catch (error) {
      console.error('Error getting current user:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<void> => {
    try {
      const response = await api.get<{ authorization_url: string }>('/auth/google');
      window.location.href = response.data.authorization_url;
      console.log('Redirecting to Google OAuth:', response.data.authorization_url);
    } catch (error) {
      console.error('Error initiating Google login:', error);
    }
  };

  const loginWithGitHub = async (): Promise<void> => {
    try {
      const response = await api.get<{ authorization_url: string }>('/auth/github');
      window.location.href = response.data.authorization_url;
    } catch (error) {
      console.error('Error initiating GitHub login:', error);
    }
  };

  interface OAuthCallbackResponse {
    access_token: string;
    user: User;
  }

  const handleOAuthCallback = async (
    provider: string,
    code: string,
    state: string
  ): Promise<boolean> => {


    try {
      const response = await api.post<OAuthCallbackResponse>(`/auth/callback/${provider}`, {
        code,
        state,
      });
      console.log(`OAuth callback sent for ${provider}:`, code, state);

      const { access_token, user: userData } = response.data;
      localStorage.setItem('token', access_token);
      setToken(access_token);
      console.log('OAuth login successful:', userData.username);
      setUser(userData);

      return true;
    } catch (error) {
      console.error('OAuth callback error:', error);
      return false;
    }
  };

  const logout = (): void => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    loading,
    loginWithGoogle,
    loginWithGitHub,
    handleOAuthCallback,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;