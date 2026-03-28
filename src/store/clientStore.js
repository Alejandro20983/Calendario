import { create } from "zustand";

const storedClients = JSON.parse(localStorage.getItem("clients") || "[]");

export const useClientStore = create((set) => ({
  clients: storedClients,

  addClient: (client) =>
    set((state) => {
      const updated = [...state.clients, { id: crypto.randomUUID(), ...client }];
      localStorage.setItem("clients", JSON.stringify(updated));
      return { clients: updated };
    }),

  updateClient: (id, updatedData) =>
    set((state) => {
      const updated = state.clients.map((c) =>
        c.id === id ? { ...c, ...updatedData } : c
      );
      localStorage.setItem("clients", JSON.stringify(updated));
      return { clients: updated };
    }),

  deleteClient: (id) =>
    set((state) => {
      const updated = state.clients.filter((c) => c.id !== id);
      localStorage.setItem("clients", JSON.stringify(updated));
      return { clients: updated };
    }),
}));