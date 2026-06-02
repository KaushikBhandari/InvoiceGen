import { useState } from "react";
import { useSettingsStore } from "../store/useSettingsStore";
import {
  Save,
  Building2,
  Receipt,
  Palette,
  CheckCircle2,
  Upload,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";
import { compressImageToBase64 } from "../utils/imageCompression";
import toast from "react-hot-toast";

const Settings = () => {
  const { settings, updateSettings } = useSettingsStore();
  const [formData, setFormData] = useState(settings);
  const [showSavedData, setShowSavedData] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [activeTab, setActiveTab] = useState("business");

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);
    try {
      const base64 = await compressImageToBase64(file);
      setFormData({
        ...formData,
        businessInfo: { ...formData.businessInfo, logo: base64 },
      });
      toast.success("Logo uploaded successfully!");
    } catch (error) {
      toast.error("Failed to process image");
    } finally {
      setIsCompressing(false);
    }
  };

  const handleSave = () => {
    updateSettings(formData);
    setShowSavedData(true);
    setTimeout(() => setShowSavedData(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Settings
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Configure your business profile, default taxes, and preferences.
          </p>
        </div>
        <button
          onClick={handleSave}
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-md flex items-center gap-2"
        >
          {showSavedData ? <CheckCircle2 size={18} /> : <Save size={18} />}
          {showSavedData ? "Saved Successfully" : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation Sidebar for Settings (Optional for larger screens) */}
        <div className="md:col-span-1 space-y-2">
          <div className="glass-card p-2 space-y-1">
            <button
              onClick={() => setActiveTab("business")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-left transition-colors ${
                activeTab === "business"
                  ? "bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <Building2 size={18} /> Business Profile
            </button>
            <button
              onClick={() => setActiveTab("invoicing")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-left transition-colors ${
                activeTab === "invoicing"
                  ? "bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <Receipt size={18} /> Invoicing Defaults
            </button>
            <button
              onClick={() => setActiveTab("appearance")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-left transition-colors ${
                activeTab === "appearance"
                  ? "bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <Palette size={18} /> Appearance
            </button>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          {activeTab === "business" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card overflow-hidden"
            >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 size={20} className="text-primary-500" /> Business
                Information
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 flex items-center gap-6">
                  {formData.businessInfo.logo ? (
                    <div className="relative w-24 h-24 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 overflow-hidden flex items-center justify-center">
                      <img
                        src={formData.businessInfo.logo}
                        alt="Logo"
                        className="max-w-full max-h-full object-contain"
                      />
                      <button
                        onClick={() =>
                          setFormData({
                            ...formData,
                            businessInfo: {
                              ...formData.businessInfo,
                              logo: "",
                            },
                          })
                        }
                        className="absolute inset-0 bg-black/50 text-white opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity text-xs font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="w-24 h-24 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                      <Building2 size={32} opacity={0.5} />
                    </div>
                  )}
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Company Logo
                    </label>
                    <p className="text-xs text-slate-500 mb-3">
                      Upload your business logo to appear on invoices.
                    </p>
                    <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors">
                      {isCompressing ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Upload size={16} />
                      )}
                      {isCompressing ? "Processing..." : "Upload Logo"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleLogoUpload}
                        disabled={isCompressing}
                      />
                    </label>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formData.businessInfo.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessInfo: {
                          ...formData.businessInfo,
                          name: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.businessInfo.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessInfo: {
                          ...formData.businessInfo,
                          email: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.businessInfo.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessInfo: {
                          ...formData.businessInfo,
                          phone: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    GST Number (India)
                  </label>
                  <input
                    type="text"
                    value={formData.businessInfo.gstNumber}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessInfo: {
                          ...formData.businessInfo,
                          gstNumber: e.target.value,
                        },
                      })
                    }
                    placeholder="22AAAAA0000A1Z5"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white uppercase"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Address
                  </label>
                  <textarea
                    rows={3}
                    value={formData.businessInfo.address}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessInfo: {
                          ...formData.businessInfo,
                          address: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white resize-none"
                  ></textarea>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    UPI ID (For QR Code)
                  </label>
                  <input
                    type="text"
                    value={formData.upiId || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, upiId: e.target.value })
                    }
                    placeholder="yourname@upi"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </motion.div>
          )}

          {activeTab === "invoicing" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Receipt size={20} className="text-primary-500" /> Invoicing
                Defaults
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Default Currency
                  </label>
                  <select
                    value={formData.defaultCurrency}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        defaultCurrency: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white appearance-none"
                  >
                    <option value="INR">INR (₹) - Indian Rupee</option>
                    <option value="USD">USD ($) - US Dollar</option>
                    <option value="EUR">EUR (€) - Euro</option>
                    <option value="GBP">GBP (£) - British Pound</option>
                    <option value="AED">AED - UAE Dirham</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Default Tax % (GST)
                  </label>
                  <input
                    type="number"
                    value={formData.defaultTaxPercent}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        defaultTaxPercent: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Invoice Number Format
                  </label>
                  <input
                    type="text"
                    value={formData.invoiceNumberFormat}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        invoiceNumberFormat: e.target.value,
                      })
                    }
                    placeholder="INV-{YYYY}-{0000}"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-900 dark:text-white"
                  />

                  <p className="text-xs text-slate-500 mt-2">
                    Example: INV-2024-0001
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          )}

          {activeTab === "appearance" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Palette size={20} className="text-primary-500" /> Appearance
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Application Theme
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {["light", "dark", "system"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setFormData({ ...formData, theme: t })}
                      className={`px-4 py-3 rounded-xl border-2 capitalize font-medium transition-all ${
                        formData.theme === t
                          ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                          : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">
                  Choose how the application looks to you. This does not affect the generated PDFs.
                </p>
              </div>
            </div>
          </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
