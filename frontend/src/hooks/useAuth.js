import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

// Requirement 10: a small React hook exposes authenticated state through Context API.
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider.");
  return context;
}
