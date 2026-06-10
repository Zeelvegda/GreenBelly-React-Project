import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const initialUser = {
  name: 'Guest',
  email: '',
  isAdmin: false
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(initialUser);
  const [token, setToken] = useState('');

  const login = ({ email, password }) => {
    setUser({ name: 'Green Belly Customer', email, isAdmin: email === 'admin@greenbelly.com' });
    setToken('demo-token');
  };

  const signup = ({ name, email }) => {
    setUser({ name, email, isAdmin: false });
    setToken('demo-token');
  };

  const logout = () => {
    setUser(initialUser);
    setToken('');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
