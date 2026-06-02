import { useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { compressImageToBase64 } from "../../utils/imageCompression";
import toast from "react-hot-toast";

const BusinessInfoForm = ({ data, onChange }) => {
  const [isCompressing, setIsCompressing] = useState(false);
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);
    try {
      const base64 = await compressImageToBase64(file);
      handleChange("logo", base64);
      toast.success("Logo uploaded for this invoice!");
    } catch (error) {
      toast.error("Failed to process image");
    } finally {
      setIsCompressing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Business Name
          </label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Logo URL or Upload Image (Optional)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={data.logo}
              onChange={(e) => handleChange("logo", e.target.value)}
              placeholder="https://example.com/logo.png"
              className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
            />
            <label className="cursor-pointer shrink-0 inline-flex items-center justify-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium transition-colors text-slate-700 dark:text-slate-300">
              {isCompressing ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
              Upload
              <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={isCompressing} />
            </label>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Email
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Phone
          </label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            GST Number
          </label>
          <input
            type="text"
            value={data.gstNumber}
            onChange={(e) => handleChange("gstNumber", e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white uppercase"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Website
          </label>
          <input
            type="text"
            value={data.website}
            onChange={(e) => handleChange("website", e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Address
          </label>
          <textarea
            rows={2}
            value={data.address}
            onChange={(e) => handleChange("address", e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white resize-none"
          ></textarea>
        </div>
      </div>
    </div>
  );
};

export default BusinessInfoForm;
