import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Configure axios base URL
  axios.defaults.baseURL = 'http://localhost:5000';

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      
      if (storedToken) {
        try {
          // Set token in axios headers
          axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;

          // Verify token and fetch user profile
          const response = await axios.get('/api/auth/profile');
          
          console.log('✅ Token validated, user:', response.data);
          setToken(storedToken);
          setUser(response.data);
        } catch (err) {
          // Token is invalid, clear it
          console.error('❌ Token validation failed:', err.response?.data?.message || err.message);
          localStorage.removeItem('token');
          delete axios.defaults.headers.common['Authorization'];
          setToken(null);
          setUser(null);
        }
      } else {
        setLoading(false);
      }
      
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      const { token: newToken, _id, name, email: userEmail, role, skills, accountStatus } = response.data;
      
      // Create clean user object without token
      const userData = { _id, name, email: userEmail, role, skills, accountStatus };
      
      console.log('✅ Login successful - User:', name, '| Role:', role);

      // Set token in state and localStorage
      setToken(newToken);
      localStorage.setItem('token', newToken);
      
      // Set axios default header
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
      
      // Set user
      setUser(userData);

      return { success: true, user: userData };
    } catch (err) {
      console.error('❌ Login failed:', err.response?.data?.message || err.message);
      const errorMessage = err.response?.data?.message || 'Login failed. Please try again.';
      throw new Error(errorMessage);
    }
  };

  const logout = () => {
    console.log('🔓 Logging out...');
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    updateUser,
    isAuthenticated: !!token && !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

