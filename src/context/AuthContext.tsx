import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';
import { authService, Profile } from '@/services/auth';



interface AuthContextType {
  user: Profile | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string, fullName: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<Profile>) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for saved token and fetch user profile
  useEffect(() => {
    const checkUser = async () => {
      try {
        const token = await AsyncStorage.getItem('@auth_token');
        if (token) {
          try {
            const data = await authService.getProfile();
            setUser(data);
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
        setUser({ id: '1', email, fullName: email.split('@')[0] });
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

  const updateUser = (userData: Partial<Profile>) => {
    setUser((prevUser) => prevUser ? { ...prevUser, ...userData } : null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, isLoading }}>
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
