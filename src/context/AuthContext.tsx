import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string, fullName: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for saved token and fetch user profile
  useEffect(() => {
    const checkUser = async () => {
      try {
        const token = await AsyncStorage.getItem('@auth_token');
        if (token) {
          // If we have a token, we might want to fetch the current user profile
          // This requires a /auth/profile endpoint on your NestJS API
          try {
             // For now, we'll assume there's a /auth/profile endpoint
             // If not, we might just set a generic user or wait until we build it
             const response = await api.get('/auth/profile');
             setUser(response.data);
          } catch (apiError) {
             console.log('Failed to fetch user profile, token might be invalid');
             await AsyncStorage.removeItem('@auth_token');
          }
        }
      } catch (error) {
        console.error('Error checking user session', error);
      } finally {
        setIsLoading(false);
      }
    };
    checkUser();
  }, []);

  const login = async (email: string, pass: string) => {
    try {
      // Assuming your NestJS endpoint is POST /auth/login
      const response = await api.post('/auth/login', { email, password: pass });
      const { access_token, user: userData } = response.data;
      
      if (access_token) {
        await AsyncStorage.setItem('@auth_token', access_token);
      }
      
      if (userData) {
        setUser(userData);
      } else {
        // Fallback if API doesn't return user info directly on login
        setUser({ id: '1', email, name: email.split('@')[0] });
      }
    } catch (error) {
      console.error('Login error', error);
      throw new Error('Please check your login credentials');
    }
  };

  const register = async (email: string, pass: string, fullName: string) => {
    try {
      const response = await api.post('/auth/register', { email, password: pass, fullName });
      const { access_token, user: userData } = response.data;
      
      if (access_token) {
        await AsyncStorage.setItem('@auth_token', access_token);
      }
      
      if (userData) {
        setUser(userData);
      }
    } catch (error: any) {
      console.error('Register error', error);
      throw new Error(error.response?.data?.message || 'An error occurred during registration');
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('@auth_token');
      setUser(null);
    } catch (error) {
      console.error('Logout error', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
