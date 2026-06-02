import { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FilePlus2,
  Files,
  Users,
  Settings as SettingsIcon,
  Menu,
  FileText,
  Moon,
  Sun,
  Monitor,
  LogOut,
} from "lucide-react";
import { useSettingsStore } from "../store/useSettingsStore";
import { useInvoiceStore } from "../store/useInvoiceStore";
import { useClientStore } from "../store/useClientStore";
import { useAuth } from "../contexts/AuthContext";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import clsx from "clsx";

const navItems = [
  { path: "/app", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/app/create", icon: FilePlus2, label: "Create Invoice" },
  { path: "/app/invoices", icon: Files, label: "Saved Invoices" },
  { path: "/app/clients", icon: Users, label: "Clients" },
  { path: "/app/settings", icon: SettingsIcon, label: "Settings" },
];

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { settings, updateSettings, setSettings } = useSettingsStore();
  const { setInvoices } = useInvoiceStore();
  const { setClients } = useClientStore();
  const { user, logout } = useAuth();
  const location = useLocation();

  // Fetch Firebase Data on Mount
  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        // Fetch Settings
        const settingsSnap = await getDoc(
          doc(db, "users", user.uid, "settings", "user-settings"),
        );
        if (settingsSnap.exists()) {
          setSettings(settingsSnap.data());
        }

        // Fetch Invoices
        const invoicesSnap = await getDocs(
          collection(db, "users", user.uid, "invoices"),
        );
        const loadedInvoices = invoicesSnap.docs.map((doc) => doc.data());
        setInvoices(loadedInvoices);

        // Fetch Clients
        const clientsSnap = await getDocs(
          collection(db, "users", user.uid, "clients"),
        );
        const loadedClients = clientsSnap.docs.map((doc) => doc.data());
        setClients(loadedClients);
      } catch (error) {
        console.error("Failed to sync data from cloud:", error);
      }
    };

    fetchData();
  }, [user, setSettings, setInvoices, setClients]);

  // Close sidebar on mobile when route changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => {
    const nextTheme =
      settings.theme === "light"
        ? "dark"
        : settings.theme === "dark"
          ? "system"
          : "light";
    updateSettings({ theme: nextTheme });
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-800/50 w-64 shadow-xl z-20">
      <div className="h-16 flex items-center px-6 border-b border-slate-200/50 dark:border-slate-800/50">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="bg-primary-500 p-1.5 rounded-lg text-white">
            <FileText size={20} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-xl tracking-tight">
            Invoice<span className="text-primary-500">Gen</span>
          </span>
        </NavLink>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            location.pathname === item.path ||
            (item.path !== "/app" && location.pathname.startsWith(item.path));
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200",
              )}
            >
              <Icon
                size={18}
                className={clsx(
                  isActive && "text-primary-600 dark:text-primary-400",
                )}
              />
              {item.label}
              {isActive && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute left-0 w-1 h-8 bg-primary-600 rounded-r-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800">
          <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 flex items-center justify-center font-bold text-sm">
            {settings.businessInfo.name
              ? settings.businessInfo.name.charAt(0).toUpperCase()
              : "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
              {settings.businessInfo.name || "User"}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {settings.businessInfo.email || "Complete profile"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-animated-mesh relative overflow-hidden">
      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-y-0 left-0 z-50 lg:hidden"
          >
            <SidebarContent />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block z-20">
        <SidebarContent />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-10 sticky top-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu size={20} />
          </button>

          <div className="flex-1" />

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
              title="Toggle Theme"
            >
              {settings.theme === "light" ? (
                <Sun size={18} />
              ) : settings.theme === "dark" ? (
                <Moon size={18} />
              ) : (
                <Monitor size={18} />
              )}
            </button>
            <button
              onClick={logout}
              className="p-2 rounded-full hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400 transition-colors text-slate-600 dark:text-slate-400"
              title="Log Out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="max-w-7xl mx-auto"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
