import { createContext, useContext, useState, useEffect } from "react";
import api, { getToken, getStoredUser } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // 'login' or 'register'

  const refreshUser = async () => {
    if (!getToken()) {
      setUser(null);
      setLoading(false);
      return null;
    }
    try {
      const liveUser = await api.auth.getMe();
      setUser(liveUser);
      return liveUser;
    } catch (err) {
      console.warn("Session expired or unreachable:", err);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (usernameOrEmail, password) => {
    const res = await api.auth.login({
      username_or_email: usernameOrEmail,
      password,
    });
    setUser(res.user);
    setIsAuthModalOpen(false);
    return res.user;
  };

  const register = async (username, email, password) => {
    const res = await api.auth.register({
      username,
      email,
      password,
    });
    setUser(res.user);
    setIsAuthModalOpen(false);
    return res.user;
  };

  const logout = () => {
    api.auth.logout();
    setUser(null);
  };

  const openAuth = (mode = "login") => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuth = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthModalOpen,
        authMode,
        setAuthMode,
        login,
        register,
        logout,
        refreshUser,
        openAuth,
        closeAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
