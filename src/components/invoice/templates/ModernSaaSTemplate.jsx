import { formatCurrency } from "../../../utils/calculations";

const ModernSaaSTemplate = ({ data }) => {
  return (
    <div
      className="bg-[#fafafa] p-8 sm:p-12 min-h-[1122px] w-full max-w-[794px] mx-auto text-slate-900 shadow-sm font-sans"
      id="invoice-preview"
    >
      {/* SaaS Style Header */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8 flex justify-between items-center relative overflow-hidden">
        {/* Decorative Blur */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-100/50 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-100/50 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2"></div>

        <div className="z-10">
          {data.businessInfo.logo && (
            <img
              src={data.businessInfo.logo}
              alt="Company Logo"
              className="h-10 object-contain mb-2"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-1">
            {data.businessInfo.name || "Your Company"}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {data.businessInfo.email}
          </p>
        </div>

        <div className="text-right z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 font-medium text-sm mb-3 tracking-wide">
            INVOICE
          </span>
          <p className="text-2xl font-bold text-slate-900">
            {data.invoiceNumber}
          </p>
          <p className="text-sm text-slate-500 mt-1">{data.date}</p>
        </div>
      </div>

      <div className="flex gap-8 mb-8">
        <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            Bill To
          </h3>
          <p className="font-bold text-slate-900 text-lg">
            {data.clientInfo.name || "Client Name"}
          </p>
          {data.clientInfo.company && (
            <p className="text-slate-600">{data.clientInfo.company}</p>
          )}
          <p className="text-slate-500 text-sm mt-2 whitespace-pre-wrap">
            {data.clientInfo.address}
          </p>
          <p className="text-slate-500 text-sm mt-2">{data.clientInfo.email}</p>
        </div>

        <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            Payment Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500 text-sm">Due Date</span>
              <span className="font-medium text-slate-900 text-sm">
                {data.dueDate}
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500 text-sm">Terms</span>
              <span className="font-medium text-slate-900 text-sm">
                {data.paymentTerms || "Due on receipt"}
              </span>
            </div>
            {data.poNumber && (
              <div className="flex justify-between pb-2">
                <span className="text-slate-500 text-sm">PO Number</span>
                <span className="font-medium text-slate-900 text-sm">
                  {data.poNumber}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Items Table - Clean SaaS Look */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-8">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">
                Description
              </th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                Qty
              </th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                Rate
              </th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.items.map((item, index) => (
              <tr
                key={item.id || index}
                className="group hover:bg-slate-50/50 transition-colors"
              >
                <td className="py-5 px-6">
                  <p className="font-medium text-slate-900">
                    {item.name || "Plan Subscription"}
                  </p>
                  {item.description && (
                    <p className="text-sm text-slate-500 mt-1">
                      {item.description}
                    </p>
                  )}
                </td>
                <td className="py-5 px-6 text-right text-slate-600 align-top">
                  {item.quantity}
                </td>
                <td className="py-5 px-6 text-right text-slate-600 align-top">
                  {formatCurrency(item.unitPrice, data.currency)}
                </td>
                <td className="py-5 px-6 text-right font-medium text-slate-900 align-top">
                  {formatCurrency(item.amount, data.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals Section inside the table card */}
        <div className="bg-slate-50/50 p-6 sm:p-8 flex justify-end border-t border-slate-100">
          <div className="w-64 space-y-3">
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Subtotal</span>
              <span className="font-medium text-slate-900">
                {formatCurrency(data.subtotal, data.currency)}
              </span>
            </div>
            {data.totalDiscount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Discount</span>
                <span className="font-medium text-red-500">
                  -{formatCurrency(data.totalDiscount, data.currency)}
                </span>
              </div>
            )}
            {data.totalTax > 0 && (
              <div className="flex justify-between text-slate-500 text-sm">
                <span>Tax</span>
                <span className="font-medium text-slate-900">
                  {formatCurrency(data.totalTax, data.currency)}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-200">
              <span className="font-bold text-slate-900">Total Due</span>
              <span className="text-2xl font-bold text-primary-600">
                {formatCurrency(data.grandTotal, data.currency)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        <div className="flex-1 text-sm text-slate-500">
          {data.notes && (
            <div className="mb-4">
              <span className="font-semibold text-slate-700 block mb-1">
                Notes
              </span>
              <p className="whitespace-pre-wrap">{data.notes}</p>
            </div>
          )}
          {data.terms && (
            <div>
              <span className="font-semibold text-slate-700 block mb-1">
                Terms
              </span>
              <p className="whitespace-pre-wrap">{data.terms}</p>
            </div>
          )}
        </div>

        {data.qrCode && (
          <div className="text-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <img
              src={data.qrCode}
              alt="Scan to pay"
              className="w-24 h-24 mx-auto mb-2 rounded-xl"
            />
            <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">
              Scan & Pay
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModernSaaSTemplate;
