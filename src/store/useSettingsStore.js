import { create } from "zustand";
import { persist } from "zustand/middleware";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

const defaultSettings = {
  theme: "system",
  defaultCurrency: "INR",
  defaultTaxPercent: 18,
  invoiceNumberFormat: "INV-{YYYY}-{0000}",
  businessInfo: {
    name: "",
    logo: "",
    address: "",
    gstNumber: "",
    email: "",
    phone: "",
    website: "",
  },
};

export const useSettingsStore = create()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      setSettings: (settings) => set({ settings }),
      updateSettings: async (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
        if (auth.currentUser) {
          const { settings } = get();
          try {
            await setDoc(
              doc(
                db,
                "users",
                auth.currentUser.uid,
                "settings",
                "user-settings",
              ),
              settings,
            );
          } catch (error) {
            console.error("Error saving settings to cloud:", error);
          }
        }
      },
    }),
    {
      name: "settings-storage",
    },
  ),
);
