import { create } from "zustand";
import { persist } from "zustand/middleware";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

export const useClientStore = create()(
  persist(
    (set) => ({
      clients: [],
      setClients: (clients) => set({ clients }),
      addClient: async (client) => {
        set((state) => ({ clients: [...state.clients, client] }));
        if (auth.currentUser) {
          try {
            await setDoc(
              doc(db, "users", auth.currentUser.uid, "clients", client.id),
              client,
            );
          } catch (error) {
            console.error("Error saving client to cloud:", error);
          }
        }
      },
      updateClient: async (updatedClient) => {
        set((state) => ({
          clients: state.clients.map((c) =>
            c.id === updatedClient.id ? updatedClient : c,
          ),
        }));
        if (auth.currentUser) {
          try {
            await setDoc(
              doc(
                db,
                "users",
                auth.currentUser.uid,
                "clients",
                updatedClient.id,
              ),
              updatedClient,
            );
          } catch (error) {
            console.error("Error updating client in cloud:", error);
          }
        }
      },
      deleteClient: async (id) => {
        set((state) => ({
          clients: state.clients.filter((c) => c.id !== id),
        }));
        if (auth.currentUser) {
          try {
            await deleteDoc(
              doc(db, "users", auth.currentUser.uid, "clients", id),
            );
          } catch (error) {
            console.error("Error deleting client from cloud:", error);
          }
        }
      },
    }),
    {
      name: "client-storage",
    },
  ),
);
