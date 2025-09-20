

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useAuth = create(
  persist(
    (set) => ({
      loggedIn: false,
      token: null,
      user: null,
      role: "ADMIN",
      verified: false,
      product: null,
      registerEmail: "",

      setLoggedIn: (value) => set({ loggedIn: value }),
      setToken: (token) => set({ token }),
      setVerified: (value) => set({ verified: value }),
      setUser: (user) => set({ user, loggedIn: true }),
      setUserRoleType: (role) => set({ role }),
      setRegisterEmail: (registerEmail) => set({ registerEmail }),
      
      logout: () => {
        set({
          loggedIn: false,
          token: null,
          user: null,
          role: null,
          verified: false,
          product: ""
        });
        // if (typeof window !== "undefined") {
        //   window.location.replace("/login");
        // }
      },
    }),
    {
      name: "cuffino-store",
      storage: typeof window !== 'undefined' 
        ? createJSONStorage(() => localStorage) // Ensure this only happens in the client
        : undefined, // Avoid localStorage access during SSR
    }
  )
);

export default useAuth;
