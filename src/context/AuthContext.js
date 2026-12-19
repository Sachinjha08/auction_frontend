import React, { createContext, useState, useEffect } from "react";
import { loginUser, registerUser, getProfile } from "../services/auth";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    getProfile(token)
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, [token]);

  const login = async (email, password) => {
    const res = await loginUser(email, password);
    if (res.token) {
      localStorage.setItem("token", res.token);
      setToken(res.token);
      setUser(res.user);
      return true;
    }
    return false;
  };

  const register = (...args) => registerUser(...args);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, token, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
