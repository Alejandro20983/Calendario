import { create } from "zustand";

const storedUser = JSON.parse(localStorage.getItem("user") || "null");

export const useAuthStore = create ((set) => ({
    user: storedUser,

    login: (email) => {
        const newUser = {email};
        localStorage.setItem("user", JSON.stringify(newUser));
        set({user: newUser});
    },

    logout: () => {
        localStorage.removeItem("user");
        set({user: null});
    },
}));