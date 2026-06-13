"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  role: "farmer" | "dealer" | "admin";
  profileComplete: boolean;
  verified: boolean;
  location?: string;
  businessId?: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (
    email: string,
    password: string,
    name: string,
    role: "farmer" | "dealer",
    location?: string,
    businessId?: string
  ) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleThemeChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };
    handleThemeChange(mediaQuery);
    
    try {
      mediaQuery.addEventListener('change', handleThemeChange);
      return () => mediaQuery.removeEventListener('change', handleThemeChange);
    } catch (err) {
      try {
        mediaQuery.addListener(handleThemeChange);
        return () => mediaQuery.removeListener(handleThemeChange);
      } catch (_) {}
    }
  }, []);

  useEffect(() => {
    // Check for existing session and validate with backend
    const savedUser = localStorage.getItem("agrilink-user");
    const savedToken = localStorage.getItem("agrilink-token");

    if (savedUser && savedToken) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed && typeof parsed === "object") {
          // Ensure user has id field
          if (!parsed.id && parsed._id) {
            parsed.id = parsed._id.toString();
          }
          setUser(parsed);
        }
      } catch (e) {
        console.error("Failed to parse saved user from localStorage", e);
      }

      // Validate token with backend
      fetch(`${API_BASE}/api/users/me`, {
        headers: {
          Authorization: `Bearer ${savedToken}`,
        },
      })
        .then(async (res) => {
          if (res.ok) {
            return res.json();
          }
          if (res.status === 401 || res.status === 403) {
            throw new Error("UNAUTHORIZED");
          }
          // For other server errors, fallback to the locally saved user
          return { user: JSON.parse(savedUser) };
        })
        .then((data) => {
          if (data.user) {
            const user = data.user;
            // Ensure user has id field
            if (!user.id && user._id) {
              user.id = user._id.toString();
            }
            setUser(user);
            localStorage.setItem("agrilink-user", JSON.stringify(user));
          }
        })
        .catch((err) => {
          if (err.message === "UNAUTHORIZED") {
            // Token invalid, clear storage
            setUser(null);
            localStorage.removeItem("agrilink-user");
            localStorage.removeItem("agrilink-token");
          } else {
            console.warn(
              "Failed to validate session with backend (possible network error). Preserving local session.",
              err
            );
          }
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Login error:", data.error || "Unknown error");
        setIsLoading(false);
        return false;
      }

      const { token, user } = data;
      if (!user || !token) {
        console.error("Invalid response: missing user or token");
        setIsLoading(false);
        return false;
      }

      // Ensure user has id field
      if (!user.id && user._id) {
        user.id = user._id.toString();
      }

      setUser(user);
      localStorage.setItem("agrilink-user", JSON.stringify(user));
      localStorage.setItem("agrilink-token", token);
      setIsLoading(false);
      return true;
    } catch (e) {
      console.error("Login network error:", e);
      setIsLoading(false);
      return false;
    }
  };

  const signup = async (
    email: string,
    password: string,
    name: string,
    role: "farmer" | "dealer",
    location?: string,
    businessId?: string
  ): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          name,
          role,
          location,
          businessId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Signup error:", data.error || "Unknown error");
        setIsLoading(false);
        return false;
      }

      const { token, user } = data;
      if (!user || !token) {
        console.error("Invalid response: missing user or token");
        setIsLoading(false);
        return false;
      }

      // Ensure user has id field
      if (!user.id && user._id) {
        user.id = user._id.toString();
      }

      setUser(user);
      localStorage.setItem("agrilink-user", JSON.stringify(user));
      localStorage.setItem("agrilink-token", token);
      setIsLoading(false);
      return true;
    } catch (e) {
      console.error("Signup network error:", e);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("agrilink-user");
    localStorage.removeItem("agrilink-token");
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("agrilink-user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, updateProfile, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
