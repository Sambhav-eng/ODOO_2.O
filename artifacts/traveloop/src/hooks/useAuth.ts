import { useState, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { api, type ApiUser } from "@/lib/api";

type LocalUser = {
  id?: string;
  email: string;
  name: string;
  avatar?: string;
};

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage<boolean>("traveloop_is_logged_in", false);
  const [user, setUser] = useLocalStorage<LocalUser | null>("traveloop_user", null);
  const [apiError, setApiError] = useState<string | null>(null);

  const login = useCallback(
    async (email: string, password?: string): Promise<void> => {
      setApiError(null);

      if (password) {
        try {
          const { token, user: apiUser } = await api.auth.login(email, password);
          api.token.set(token);
          setIsLoggedIn(true);
          setUser({ id: apiUser.id, email: apiUser.email, name: apiUser.name });
          return;
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Login failed";
          if (msg === "Database not available") {
            // Fall through to mock login if DB is unavailable
          } else {
            setApiError(msg);
            throw err;
          }
        }
      }

      // Fallback: mock login (used when API is down or no password provided)
      setIsLoggedIn(true);
      setUser({
        email,
        name: email.split("@")[0],
        avatar: `https://i.pravatar.cc/150?u=${email}`,
      });
    },
    [setIsLoggedIn, setUser],
  );

  const register = useCallback(
    async (name: string, email: string, password: string): Promise<void> => {
      setApiError(null);
      try {
        const { token, user: apiUser } = await api.auth.register(name, email, password);
        api.token.set(token);
        setIsLoggedIn(true);
        setUser({ id: apiUser.id, email: apiUser.email, name: apiUser.name });
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Registration failed";
        if (msg === "Database not available") {
          // Fall through to mock register
          setIsLoggedIn(true);
          setUser({ email, name, avatar: `https://i.pravatar.cc/150?u=${email}` });
          return;
        }
        setApiError(msg);
        throw err;
      }
    },
    [setIsLoggedIn, setUser],
  );

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUser(null);
    api.token.clear();
  }, [setIsLoggedIn, setUser]);

  return { isLoggedIn, user, login, register, logout, apiError };
}
