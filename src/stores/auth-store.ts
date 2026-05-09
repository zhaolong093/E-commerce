import { create } from "zustand";

export type Role = "admin" | "staff" | "customer";
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  initials: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  hydrate: () => void;
  login: (email: string) => AuthUser;
  logout: () => void;
}

const TOKEN_KEY = "lreturns_token";
const USER_KEY = "lreturns_user";

function makeUser(email: string): AuthUser {
  const local = email.split("@")[0] || "user";
  const parts = local.replace(/[._-]+/g, " ").split(" ").filter(Boolean);
  const name = parts.map((p) => p[0].toUpperCase() + p.slice(1)).join(" ") || "Admin User";
  const initials = (parts[0]?.[0] ?? "A").toUpperCase() + (parts[1]?.[0] ?? "U").toUpperCase();
  return { id: "u-self", name, email, role: "admin", initials };
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  hydrate: () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem(TOKEN_KEY);
    const userRaw = localStorage.getItem(USER_KEY);
    if (token && userRaw) {
      try {
        set({ token, user: JSON.parse(userRaw), isAuthenticated: true });
      } catch {
        /* ignore */
      }
    }
  },
  login: (email) => {
    const user = makeUser(email);
    const token = "mock-" + Math.random().toString(36).slice(2);
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
    set({ user, token, isAuthenticated: true });
    return user;
  },
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
    set({ user: null, token: null, isAuthenticated: false });
  },
}));