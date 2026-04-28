import { createContext, useContext, useEffect, useState } from "react";

import { login, signup } from "../api/authApi";

const AuthContext = createContext(null);

const TOKEN_KEY = "focusforge_token";
const USER_KEY = "focusforge_user";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [bootstrapping, setBootstrapping] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);

    if (storedToken) {
      setToken(storedToken);
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setBootstrapping(false);
  }, []);

  const persistSession = (authPayload) => {
    localStorage.setItem(TOKEN_KEY, authPayload.token);
    localStorage.setItem(USER_KEY, JSON.stringify(authPayload.user));
    setToken(authPayload.token);
    setUser(authPayload.user);
  };

  const loginUser = async (payload) => {
    const response = await login(payload);
    persistSession(response);
    return response;
  };

  const signupUser = async (payload) => {
    const response = await signup(payload);
    persistSession(response);
    return response;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        bootstrapping,
        loginUser,
        signupUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
