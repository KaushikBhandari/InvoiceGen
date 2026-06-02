import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

export const useInvoiceStore = create()(
  persist(
    (set, get) => ({
      invoices: [],
      currentInvoice: null,
      setInvoices: (invoices) => set({ invoices }),
      addInvoice: async (invoice) => {
        set((state) => ({ invoices: [...state.invoices, invoice] }));
        if (auth.currentUser) {
          try {
            await setDoc(
              doc(db, "users", auth.currentUser.uid, "invoices", invoice.id),
              invoice,
            );
          } catch (error) {
            console.error("Error saving invoice to cloud:", error);
          }
        }
      },
      updateInvoice: async (updatedInvoice) => {
        set((state) => ({
          invoices: state.invoices.map((inv) =>
            inv.id === updatedInvoice.id ? updatedInvoice : inv,
          ),
        }));
        if (auth.currentUser) {
          try {
            await setDoc(
              doc(
                db,
                "users",
                auth.currentUser.uid,
                "invoices",
                updatedInvoice.id,
              ),
              updatedInvoice,
            );
          } catch (error) {
            console.error("Error updating invoice in cloud:", error);
          }
        }
      },
      deleteInvoice: async (id) => {
        set((state) => ({
          invoices: state.invoices.filter((inv) => inv.id !== id),
        }));
        if (auth.currentUser) {
          try {
            await deleteDoc(
              doc(db, "users", auth.currentUser.uid, "invoices", id),
            );
          } catch (error) {
            console.error("Error deleting invoice from cloud:", error);
          }
        }
      },
      setCurrentInvoice: (invoice) => set({ currentInvoice: invoice }),
      duplicateInvoice: (id) => {
        const { invoices, addInvoice } = get();
        const invoiceToDuplicate = invoices.find((inv) => inv.id === id);
        if (invoiceToDuplicate) {
          addInvoice({
            ...invoiceToDuplicate,
            id: uuidv4(),
            invoiceNumber: `${invoiceToDuplicate.invoiceNumber}-COPY`,
            status: "Draft",
          });
        }
      },
    }),
    {
      name: "invoice-storage",
    },
  ),
);
