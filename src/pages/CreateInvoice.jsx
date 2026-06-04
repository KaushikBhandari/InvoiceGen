import { useState, useEffect } from "react";
import { useInvoiceStore } from "../store/useInvoiceStore";
import { useSettingsStore } from "../store/useSettingsStore";
import { calculateInvoiceTotals } from "../utils/calculations";
import { v4 as uuidv4 } from "uuid";
import { Save, FileCheck2, ChevronLeft, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

import BusinessInfoForm from "../components/invoice/BusinessInfoForm";
import ClientInfoForm from "../components/invoice/ClientInfoForm";
import InvoiceItemsTable from "../components/invoice/InvoiceItemsTable";
import LivePreview from "../components/invoice/LivePreview";

const CreateInvoice = () => {
  const navigate = useNavigate();
  const { addInvoice, updateInvoice, currentInvoice, setCurrentInvoice } =
    useInvoiceStore();
  const { settings } = useSettingsStore();

  const [invoiceData, setInvoiceData] = useState({
    id: uuidv4(),
    invoiceNumber: settings.invoiceNumberFormat
      .replace("{YYYY}", new Date().getFullYear().toString())
      .replace("{0000}", Math.floor(1000 + Math.random() * 9000).toString()),
    date: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    poNumber: "",
    paymentTerms: "Due on receipt",
    businessInfo: settings.businessInfo,
    clientInfo: {
      id: "",
      name: "",
      company: "",
      address: "",
      gstNumber: "",
      email: "",
      phone: "",
    },
    items: [
      {
        id: uuidv4(),
        name: "",
        description: "",
        quantity: 1,
        unitPrice: 0,
        taxPercent: settings.defaultTaxPercent,
        discountPercent: 0,
        amount: 0,
      },
    ],
    subtotal: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    totalTax: 0,
    totalDiscount: 0,
    grandTotal: 0,
    status: "Draft",
    notes: "Thank you for your business!",
    terms: "Please make the payment within the due date.",
    signature: "",
    templateId: "minimal",
    currency: settings.defaultCurrency,
    qrCode: settings.upiId
      ? `upi://pay?pa=${settings.upiId}&pn=${settings.businessInfo.name || "Business"}&am=0&cu=INR`
      : undefined,
  });

  // If editing an existing invoice
  useEffect(() => {
    if (currentInvoice) {
      setInvoiceData(currentInvoice);
    }
  }, [currentInvoice]);

  // Cleanup on unmount
  useEffect(() => {
    return () => setCurrentInvoice(null);
  }, [setCurrentInvoice]);

  // Recalculate totals when items change
  useEffect(() => {
    const totals = calculateInvoiceTotals(invoiceData.items);
    setInvoiceData((prev) => ({
      ...prev,
      ...totals,
    }));
  }, [invoiceData.items]);

  const handleSaveDraft = () => {
    if (currentInvoice) {
      updateInvoice({ ...invoiceData, status: "Draft" });
    } else {
      addInvoice({ ...invoiceData, status: "Draft" });
    }
    navigate("/app/invoices");
  };

  const handleFinalize = () => {
    if (currentInvoice) {
      updateInvoice({ ...invoiceData, status: "Pending" });
    } else {
      addInvoice({ ...invoiceData, status: "Pending" });
    }
    navigate("/app/invoices");
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 h-auto md:h-[calc(100vh-8rem)]">
      {/* Form Section */}
      <div className="w-full md:w-1/2 lg:w-5/12 xl:w-[40%] flex flex-col h-[70vh] md:h-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mb-6 md:mb-0">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/app")}
              className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              {currentInvoice ? "Edit Invoice" : "New Invoice"}
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSaveDraft}
              className="px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5"
            >
              <Save size={16} /> Draft
            </button>
            <button
              onClick={handleFinalize}
              className="px-3 py-1.5 text-sm font-medium text-white bg-primary-600 border border-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-sm flex items-center gap-1.5"
            >
              <FileCheck2 size={16} /> Finalize
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-8 custom-scrollbar">
          {/* Invoice Details */}
          <section>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Invoice Details
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Invoice Number
                </label>
                <input
                  type="text"
                  value={invoiceData.invoiceNumber}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      invoiceNumber: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Currency
                </label>
                <select
                  value={invoiceData.currency}
                  onChange={(e) =>
                    setInvoiceData({ ...invoiceData, currency: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white appearance-none"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Invoice Date
                </label>
                <div className="relative">
                  <Calendar
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={14}
                  />
                  <input
                    type="date"
                    value={invoiceData.date}
                    onChange={(e) =>
                      setInvoiceData({ ...invoiceData, date: e.target.value })
                    }
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Due Date
                </label>
                <div className="relative">
                  <Calendar
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={14}
                  />
                  <input
                    type="date"
                    value={invoiceData.dueDate}
                    onChange={(e) =>
                      setInvoiceData({
                        ...invoiceData,
                        dueDate: e.target.value,
                      })
                    }
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  PO Number (Optional)
                </label>
                <input
                  type="text"
                  value={invoiceData.poNumber}
                  onChange={(e) =>
                    setInvoiceData({ ...invoiceData, poNumber: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </section>

          {/* Template Selection */}
          <section>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Template
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              <button
                onClick={() =>
                  setInvoiceData({ ...invoiceData, templateId: "minimal" })
                }
                className={`py-2 px-3 rounded-xl border ${invoiceData.templateId === "minimal" ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400" : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300"} transition-all text-sm font-medium`}
              >
                Minimal
              </button>
              <button
                onClick={() =>
                  setInvoiceData({ ...invoiceData, templateId: "indian-gst" })
                }
                className={`py-2 px-3 rounded-xl border ${invoiceData.templateId === "indian-gst" ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400" : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300"} transition-all text-sm font-medium`}
              >
                Indian GST
              </button>
              <button
                onClick={() =>
                  setInvoiceData({ ...invoiceData, templateId: "modern-saas" })
                }
                className={`py-2 px-3 rounded-xl border ${invoiceData.templateId === "modern-saas" ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400" : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300"} transition-all text-sm font-medium`}
              >
                Modern SaaS
              </button>
              <button
                onClick={() =>
                  setInvoiceData({ ...invoiceData, templateId: "corporate" })
                }
                className={`py-2 px-3 rounded-xl border ${invoiceData.templateId === "corporate" ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400" : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300"} transition-all text-sm font-medium`}
              >
                Corporate
              </button>
              <button
                onClick={() =>
                  setInvoiceData({
                    ...invoiceData,
                    templateId: "creative-agency",
                  })
                }
                className={`col-span-2 lg:col-span-1 py-2 px-3 rounded-xl border ${invoiceData.templateId === "creative-agency" ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400" : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300"} transition-all text-sm font-medium`}
              >
                Creative Agency
              </button>
            </div>
          </section>

          {/* Business Info */}
          <section>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Your Details
            </h2>
            <BusinessInfoForm
              data={invoiceData.businessInfo}
              onChange={(data) =>
                setInvoiceData({ ...invoiceData, businessInfo: data })
              }
            />
          </section>

          {/* Client Info */}
          <section>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Client Details
            </h2>
            <ClientInfoForm
              data={invoiceData.clientInfo}
              onChange={(data) =>
                setInvoiceData({ ...invoiceData, clientInfo: data })
              }
            />
          </section>

          {/* Items */}
          <section>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Invoice Items
            </h2>
            <InvoiceItemsTable
              items={invoiceData.items}
              onChange={(items) => setInvoiceData({ ...invoiceData, items })}
              currency={invoiceData.currency}
            />
          </section>

          {/* Notes & Terms */}
          <section>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Additional Info
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Notes
                </label>
                <textarea
                  rows={2}
                  value={invoiceData.notes}
                  onChange={(e) =>
                    setInvoiceData({ ...invoiceData, notes: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white resize-none"
                ></textarea>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Terms & Conditions
                </label>
                <textarea
                  rows={2}
                  value={invoiceData.terms}
                  onChange={(e) =>
                    setInvoiceData({ ...invoiceData, terms: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm text-slate-900 dark:text-white resize-none"
                ></textarea>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Live Preview Section */}
      <div className="w-full md:w-1/2 lg:w-7/12 xl:w-[60%] h-[70vh] md:h-full block">
        <LivePreview invoice={invoiceData} />
      </div>
    </div>
  );
};

export default CreateInvoice;
