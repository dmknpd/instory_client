import { create } from "zustand";

interface TokenState {
  token: string | null;
  setToken: (token: string | null) => void;
}

const getInitialToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("accessToken");
};

export const useTokenStore = create<TokenState>((set) => ({
  token: getInitialToken(),
  setToken: (token) => {
    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem("accessToken", token);
      } else {
        localStorage.removeItem("accessToken");
      }
    }
    set({ token });
  },
}));
