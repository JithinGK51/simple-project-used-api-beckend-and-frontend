import { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  // Fetch current user data
  const fetchUser = async () => {
    try {
      console.log('🔍 Fetching user profile...');
      const response = await api.get('/api/auth/profile');
      console.log('✅ Profile response:', response.data);
      
      // Backend returns user data in response.data.data
      const userData = response.data.data || response.data.user || response.data;
      setUser(userData);
      console.log('✅ User set:', userData);
    } catch (error) {
      console.error('❌ Failed to fetch user:', error);
      console.error('❌ Error response:', error.response?.data);
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    console.log('📝 Registering user...');
    const response = await api.post('/api/auth/register', userData);
    console.log('✅ Registration response:', response.data);
    
    // Backend returns token immediately on registration
    const token = response.data.data?.accessToken || response.data.accessToken;
    const refreshToken = response.data.data?.refreshToken || response.data.refreshToken;
    
    // Optionally auto-login after registration
    if (token) {
      console.log('✅ Token received on registration, auto-logging in...');
      localStorage.setItem('token', token);
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      }
    }
    
    return response.data;
  };

  // Login function
  const login = async (credentials) => {
    console.log('🔐 Logging in...');
    const response = await api.post('/api/auth/login', credentials);
    console.log('✅ Login response:', response.data);
    
    // Backend returns token in response.data.data.accessToken
    const token = response.data.data?.accessToken || response.data.accessToken || response.data.token;
    console.log('✅ Token received:', token ? 'Yes' : 'No');
    
    if (!token) {
      console.error('❌ No token found in response!');
      throw new Error('No token received from server');
    }
    
    localStorage.setItem('token', token);
    
    // Also store refresh token if available
    const refreshToken = response.data.data?.refreshToken || response.data.refreshToken;
    if (refreshToken) {
      localStorage.setItem('refreshToken', refreshToken);
    }
    
    await fetchUser();
    console.log('✅ Login complete');
    return response.data;
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    setUser(null);
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

