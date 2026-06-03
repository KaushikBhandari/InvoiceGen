import { Outlet, Link } from "react-router-dom";
import { FileText, Moon, Sun, Monitor, Mail } from "lucide-react";
import { useSettingsStore } from "../store/useSettingsStore";

const LandingLayout = () => {
  const { settings, updateSettings } = useSettingsStore();

  const toggleTheme = () => {
    const nextTheme =
      settings.theme === "light"
        ? "dark"
        : settings.theme === "dark"
          ? "system"
          : "light";
    updateSettings({ theme: nextTheme });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-400/20 dark:bg-primary-600/10 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 dark:bg-indigo-600/10 blur-3xl -z-10 pointer-events-none" />

      <header className="sticky top-0 z-50 glass border-b-0 border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary-500 p-1.5 rounded-lg text-white">
                <FileText size={20} strokeWidth={2.5} />
              </div>
              <span className="font-bold text-xl tracking-tight">
                Invoice<span className="text-primary-500">Gen</span>
              </span>
            </Link>

            <nav className="hidden md:flex gap-8">
              <a
                href="#features"
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
              >
                Features
              </a>
              <a
                href="#faq"
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
              >
                FAQ
              </a>
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
              >
                {settings.theme === "light" ? (
                  <Sun size={18} />
                ) : settings.theme === "dark" ? (
                  <Moon size={18} />
                ) : (
                  <Monitor size={18} />
                )}
              </button>
              <Link
                to="/login"
                className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium text-sm transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 mt-auto bg-slate-50/50 dark:bg-[#09090b]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-center md:text-left">
          
          {/* Left Column: Brand & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <div className="bg-primary-500 p-1.5 rounded-lg text-white shadow-md shadow-primary-500/20">
                <FileText size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                Invoice<span className="text-primary-500">Gen</span>
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mt-2">
              The fastest way to create professional, beautiful invoices for your business.
            </p>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-4">
              © {new Date().getFullYear()} Crelante. All rights reserved.
            </p>
          </div>
          
          {/* Center Column: Contact & Socials */}
          <div className="flex flex-col items-center justify-center gap-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              Get in Touch
            </h4>
            <div className="flex flex-col gap-3 text-slate-500 dark:text-slate-400">
              <a href="mailto:crelanteservice@gmail.com" className="flex items-center justify-center md:justify-start gap-2 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                <Mail size={16} />
                <span className="text-sm font-medium">crelanteservice@gmail.com</span>
              </a>
              <a href="https://www.instagram.com/crelante.service/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-2 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <span className="text-sm font-medium">Instagram</span>
              </a>
            </div>
          </div>

          {/* Right Column: Built By */}
          <div className="flex flex-col items-center md:items-end justify-center gap-3">
            <div className="px-4 py-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm inline-block">
              <p className="text-slate-600 dark:text-slate-300 font-medium text-sm">
                Proudly created by <span className="text-primary-600 dark:text-primary-400 font-bold tracking-wide">Crelante</span>
              </p>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default LandingLayout;
