"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";
export type SessionUser = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: "SUPER_ADMIN" | "MANAGER" | "BUYER" | "WORKER";
};
type AuthValue = {
  user: SessionUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<SessionUser>;
  register: (data: {
    name: string;
    email: string;
    phone?: string;
    password: string;
  }) => Promise<SessionUser>;
  logout: () => Promise<void>;
  updateProfile: (data: { name: string; phone?: string }) => Promise<SessionUser>;
};
const Auth = createContext<AuthValue | null>(null);
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api<{ user: SessionUser; tokens: { accessToken: string } }>(
      "/auth/refresh",
      { method: "POST" },
    )
      .then((data) => {
        sessionStorage.setItem("yf_access", data.tokens.accessToken);
        setUser(data.user);
      })
      .catch(() => sessionStorage.removeItem("yf_access"))
      .finally(() => setLoading(false));
  }, []);
  async function authenticate(path: string, payload: object) {
    const data = await api<{
      user: SessionUser;
      tokens: { accessToken: string };
    }>(path, { method: "POST", body: JSON.stringify(payload) });
    sessionStorage.setItem("yf_access", data.tokens.accessToken);
    setUser(data.user);
    return data.user;
  }
  return (
    <Auth.Provider
      value={{
        user,
        loading,
        login: (email, password) =>
          authenticate("/auth/login", { email, password }),
        register: (data) => authenticate("/auth/register", data),
        updateProfile: async (payload) => { const data=await api<{user:SessionUser}>("/auth/profile",{method:"PATCH",body:JSON.stringify(payload)});setUser(data.user);return data.user; },
        logout: async () => {
          await api("/auth/logout", { method: "POST" }).catch(() => null);
          sessionStorage.removeItem("yf_access");
          setUser(null);
        },
      }}
    >
      {children}
    </Auth.Provider>
  );
}
export function useAuth() {
  const value = useContext(Auth);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
