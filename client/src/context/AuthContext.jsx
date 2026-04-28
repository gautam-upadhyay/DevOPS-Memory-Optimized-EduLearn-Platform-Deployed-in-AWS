import { createContext, useContext, useMemo, useState } from "react";
import api from "../api.js";

const AuthContext = createContext(null);

const getStoredUser = () => {
  const storedUser = localStorage.getItem("edulearn_user");

  try {
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("edulearn_user");
    localStorage.removeItem("edulearn_token");
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const persistSession = ({ user: nextUser, token }) => {
    localStorage.setItem("edulearn_user", JSON.stringify(nextUser));
    localStorage.setItem("edulearn_token", token);
    setUser(nextUser);
  };

  const login = async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    persistSession(data);
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    persistSession(data);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("edulearn_user");
    localStorage.removeItem("edulearn_token");
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAdmin: user?.role === "admin",
      login,
      register,
      logout,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
