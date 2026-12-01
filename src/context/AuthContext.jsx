import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('rentflow_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Keep localStorage in sync with state
  useEffect(() => {
    if (user) {
      localStorage.setItem('rentflow_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('rentflow_user');
    }
  }, [user]);

  // Simulated Mock Login
  const login = (role, email, password) => {
    // In a real app, you would validate credentials against a backend here
    let name = 'User';
    if (role === 'owner') name = 'Arun Reddy';
    if (role === 'tenant') name = 'Ravi Kumar';
    if (role === 'worker') name = 'Ramesh Kumar';

    setUser({ role, name, email });
  };

  // Simulated Mock Signup
  const signup = (role, name, email, password) => {
    // In a real app, you would create the user in the backend here
    setUser({ role, name, email });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
