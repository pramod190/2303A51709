import { useEffect, useState } from "react";
import { fetchAuthToken, getStoredAuth } from "../api/auth";

export function useAuth() {
  const [auth, setAuth] = useState(getStoredAuth());
  const [status, setStatus] = useState("ready");
  const [error, setError] = useState(null);

  useEffect(() => {
    setAuth(getStoredAuth());
  }, []);

  const authenticate = async ({ email, name, rollNo, accessCode, clientID, clientSecret }) => {
    setStatus("pending");
    setError(null);

    try {
      const token = await fetchAuthToken({ email, name, rollNo, accessCode, clientID, clientSecret });
      setAuth(token);
      setStatus("ready");
      return token;
    } catch (err) {
      setError(err?.message ?? "Failed to obtain auth token.");
      setStatus("error");
      throw err;
    }
  };

  const clearAuth = () => {
    window.localStorage.removeItem("campus-notifications-auth");
    setAuth(null);
    setError(null);
    setStatus("ready");
  };

  return { auth, status, error, authenticate, clearAuth };
}
