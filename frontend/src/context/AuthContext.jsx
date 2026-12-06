import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { apiRequest, refreshAuthSession } from "../services/api.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");

  const refreshUser = useCallback(async () => {
    try {
      const { user: currentUser } = await apiRequest("/auth/me");
      setUser(currentUser);
      setSessionError("");
      return currentUser;
    } catch (error) {
      if (error.status === 401) {
        setUser(null);
        setSessionError("");
        return null;
      }
      setSessionError(error.message);
      throw error;
    }
  }, []);

  useEffect(() => {
    const handleSessionExpired = () => {
      setUser(null);
      setSessionError("");
    };
    window.addEventListener("moodora:session-expired", handleSessionExpired);
    return () => window.removeEventListener("moodora:session-expired", handleSessionExpired);
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest("/auth/me")
      .then(({ user: currentUser }) => {
        if (active) setUser(currentUser);
      })
      .catch((error) => {
        if (active && error.status !== 401) {
          setSessionError(error.message);
          console.error("Could not restore the Moodora session:", error);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const register = useCallback(async (values) => {
    const result = await apiRequest("/auth/register", { method: "POST", body: values });
    setUser(result.user);
    setSessionError("");
    return result.user;
  }, []);

  const login = useCallback(async (values) => {
    const { rememberMe, language, ...credentials } = values;
    const result = await apiRequest("/auth/login", {
      method: "POST",
      body: { ...credentials, language, rememberMe: Boolean(rememberMe) },
    });
    setUser(result.user);
    setSessionError("");
    return result.user;
  }, []);

  const logout = useCallback(async () => {
    await apiRequest("/auth/logout", { method: "POST" });
    setUser(null);
    setSessionError("");
  }, []);

  const refreshSession = useCallback(async () => {
    await refreshAuthSession();
    return refreshUser();
  }, [refreshUser]);

  const value = useMemo(
    () => ({ user, loading, sessionError, login, register, logout, refreshUser, refreshSession }),
    [user, loading, sessionError, login, register, logout, refreshUser, refreshSession],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
