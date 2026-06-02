import { calculateItemAmount } from "../../utils/calculations";
import { Plus, Trash2, GripVertical, Copy } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

const InvoiceItemsTable = ({ items, onChange, currency }) => {
  const handleItemChange = (id, field, value) => {
    const updatedItems = items.map((item) => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        updatedItem.amount = calculateItemAmount(
          updatedItem.quantity,
          updatedItem.unitPrice,
          updatedItem.taxPercent,
          updatedItem.discountPercent,
        );
        return updatedItem;
      }
      return item;
    });
    onChange(updatedItems);
  };

  const addItem = () => {
    const newItem = {
      id: uuidv4(),
      name: "",
      description: "",
      quantity: 1,
      unitPrice: 0,
      taxPercent: 0,
      discountPercent: 0,
      amount: 0,
    };
    onChange([...items, newItem]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      onChange(items.filter((item) => item.id !== id));
    }
  };

  const duplicateItem = (id) => {
    const itemToDuplicate = items.find((item) => item.id === id);
    if (itemToDuplicate) {
      onChange([...items, { ...itemToDuplicate, id: uuidv4() }]);
    }
  };

  return (
    <div className="space-y-4 overflow-hidden">
      <div className="overflow-x-auto pb-4">
        <table className="w-full text-left min-w-[800px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="w-8 pb-3"></th>
              <th className="pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Item details
              </th>
              <th className="w-24 pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Qty
              </th>
              <th className="w-32 pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Rate
              </th>
              <th className="w-24 pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Tax %
              </th>
              <th className="w-24 pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Disc %
              </th>
              <th className="w-32 pb-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">
                Amount
              </th>
              <th className="w-16 pb-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {items.map((item) => (
              <tr key={item.id} className="group">
                <td className="py-4 align-top">
                  <div className="mt-3 text-slate-400 cursor-grab active:cursor-grabbing hover:text-slate-600 dark:hover:text-slate-300">
                    <GripVertical size={16} />
                  </div>
                </td>
                <td className="py-4 pr-4">
                  <input
                    type="text"
                    placeholder="Item name"
                    value={item.name}
                    onChange={(e) =>
                      handleItemChange(item.id, "name", e.target.value)
                    }
                    className="w-full px-3 py-2 mb-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium text-slate-900 dark:text-white placeholder:font-normal"
                  />

                  <textarea
                    placeholder="Item description (optional)"
                    value={item.description}
                    onChange={(e) =>
                      handleItemChange(item.id, "description", e.target.value)
                    }
                    rows={1}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-slate-200 dark:focus:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-xs text-slate-500 dark:text-slate-400 resize-none h-10 leading-relaxed"
                  />
                </td>
                <td className="py-4 pr-4 align-top">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(
                        item.id,
                        "quantity",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
                  />
                </td>
                <td className="py-4 pr-4 align-top">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                      {currency === "INR"
                        ? "₹"
                        : currency === "USD"
                          ? "$"
                          : currency}
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unitPrice}
                      onChange={(e) =>
                        handleItemChange(
                          item.id,
                          "unitPrice",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                </td>
                <td className="py-4 pr-4 align-top">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={item.taxPercent}
                    onChange={(e) =>
                      handleItemChange(
                        item.id,
                        "taxPercent",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
                  />
                </td>
                <td className="py-4 pr-4 align-top">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={item.discountPercent}
                    onChange={(e) =>
                      handleItemChange(
                        item.id,
                        "discountPercent",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
                  />
                </td>
                <td className="py-4 align-top text-right pt-6">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {new Intl.NumberFormat("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(item.amount)}
                  </span>
                </td>
                <td className="py-4 align-top pl-2 pt-5">
                  <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => duplicateItem(item.id)}
                      className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      title="Duplicate row"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      disabled={items.length === 1}
                      className="p-1 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                      title="Remove row"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={addItem}
        className="w-full py-3 border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50/50 dark:hover:bg-primary-900/10 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-xl flex items-center justify-center gap-2 font-medium transition-all text-sm"
      >
        <Plus size={18} /> Add New Item
      </button>
    </div>
  );
};

export default InvoiceItemsTable;
