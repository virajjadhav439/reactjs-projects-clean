import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const AuthContext = createContext();

// Create the "Provider" component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // --- NEW: Check localStorage on initial load ---
  useEffect(() => {
    // Try to get user data from localStorage
    const storedUser = localStorage.getItem('sahayak_user');
    const storedToken = localStorage.getItem('sahayak_token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
  }, []); // The empty array [] means this runs only ONCE

  // Function to log in
  const login = (userData, token) => {
    setUser(userData);
    // --- NEW: Save to localStorage ---
    localStorage.setItem('sahayak_user', JSON.stringify(userData));
    localStorage.setItem('sahayak_token', token);
  };

  // Function to log out
  const logout = () => {
    setUser(null);
    // --- NEW: Remove from localStorage ---
    localStorage.removeItem('sahayak_user');
    localStorage.removeItem('sahayak_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Create a custom hook to easily use the context
export const useAuth = () => {
  return useContext(AuthContext);
};