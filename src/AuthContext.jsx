import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "./api";
import AuthContext from "./auth-context";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    try {
      localStorage.removeItem("token");
    } catch (error) {
      console.warn("Unable to clear the legacy local auth token", error);
    }

    axios
      .get(`${API_BASE_URL}/userVerification`, { withCredentials: true })
      .then(({ data }) => {
        setUser(data.status ? data.user : null);
      })
      .catch((error) => {
        console.error("Authentication verification failed", error);
        setUser(null);
      })
      .finally(() => {
        setIsAuthLoading(false);
      });
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, setUser, isAuthLoading, isAuthenticated: Boolean(user) }}
    >
      {children}
    </AuthContext.Provider>
  );
}
