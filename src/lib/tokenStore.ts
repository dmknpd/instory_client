import { create } from "zustand";
import Cookies from "js-cookie";

export const ACCESS_TOKEN_KEY = "accessToken";

interface TokenState {
  token: string | null;
  setToken: (token: string | null) => void;
}

const getInitialToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return Cookies.get(ACCESS_TOKEN_KEY) ?? null;
};

export const useTokenStore = create<TokenState>((set) => ({
  token: getInitialToken(),
  setToken: (token) => {
    if (typeof window !== "undefined") {
      if (token) {
        const isSecure = window.location.protocol === "https:";
        Cookies.set(ACCESS_TOKEN_KEY, token, {
          secure: isSecure,
          sameSite: "lax",
          path: "/",
        });
      } else {
        Cookies.remove(ACCESS_TOKEN_KEY);
      }
    }
    set({ token });
  },
}));
