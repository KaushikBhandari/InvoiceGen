import { useClientStore } from "../../store/useClientStore";
import { Users } from "lucide-react";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const ClientInfoForm = ({ data, onChange }) => {
  const { clients } = useClientStore();
  const [showClientSelector, setShowClientSelector] = useState(false);

  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const selectClient = (client) => {
    onChange({ ...client, id: client.id || uuidv4() });
    setShowClientSelector(false);
  };

  return (
    <div className="space-y-4">
      {clients.length > 0 && (
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={() => setShowClientSelector(!showClientSelector)}
            className="text-xs font-medium text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:underline"
          >
            <Users size={14} />
            {showClientSelector ? "Hide Saved Clients" : "Select Saved Client"}
          </button>
        </div>
      )}

      {showClientSelector && (
        <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700 max-h-48 overflow-y-auto">
          {clients.map((client) => (
            <div
              key={client.id}
              onClick={() => selectClient(client)}
              className="px-3 py-2 hover:bg-white dark:hover:bg-slate-700 rounded-md cursor-pointer transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-600"
            >
              <p className="font-medium text-sm text-slate-900 dark:text-white">
                {client.name}
              </p>
              {client.company && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {client.company}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Client Name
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
            Client Company (Optional)
          </label>
          <input
            type="text"
            value={data.company}
            onChange={(e) => handleChange("company", e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
          />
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
        <div className="sm:col-span-2">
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

export default ClientInfoForm;
