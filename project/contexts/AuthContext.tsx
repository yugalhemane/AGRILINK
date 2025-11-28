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
}

interface AuthResult {
  success: boolean;
  error?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<AuthResult>;
  signup: (
    email: string,
    password: string,
    name: string,
    role: "farmer" | "dealer",
    location?: string,
    businessId?: string
  ) => Promise<AuthResult>;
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
    // Check for existing session and validate with backend
    const savedUser = localStorage.getItem("agrilink-user");
    const savedToken = localStorage.getItem("agrilink-token");

    if (savedUser && savedToken) {
      // Validate token with backend
      fetch(`${API_BASE}/api/users/me`, {
        headers: {
          Authorization: `Bearer ${savedToken}`,
        },
      })
        .then((res) => {
          if (res.ok) {
            return res.json();
          }
          throw new Error("Token invalid");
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
        .catch(() => {
          // Token invalid, clear storage
          localStorage.removeItem("agrilink-user");
          localStorage.removeItem("agrilink-token");
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMessage =
          typeof data?.error === "string"
            ? data.error
            : data?.message || "Invalid credentials";
        setIsLoading(false);
        return { success: false, error: errorMessage };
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
      return { success: true };
    } catch (e) {
      console.error("Login network error:", e);
      setIsLoading(false);
      return { success: false, error: "Unable to reach server" };
    }
  };

  const signup = async (
    email: string,
    password: string,
    name: string,
    role: "farmer" | "dealer",
    location?: string,
    businessId?: string
  ): Promise<AuthResult> => {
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
        const errorMessage =
          typeof data?.error === "string"
            ? data.error
            : data?.message || "Failed to create account";
        setIsLoading(false);
        return { success: false, error: errorMessage };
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
      return { success: true };
    } catch (e) {
      console.error("Signup network error:", e);
      setIsLoading(false);
      return { success: false, error: "Unable to reach server" };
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
