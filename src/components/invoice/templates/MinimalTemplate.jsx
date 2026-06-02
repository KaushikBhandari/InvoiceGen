import { formatCurrency } from "../../../utils/calculations";

const MinimalTemplate = ({ data }) => {
  return (
    <div
      className="bg-white p-8 sm:p-12 min-h-[1122px] w-full max-w-[794px] mx-auto text-slate-900 shadow-sm font-sans"
      id="invoice-preview"
    >
      {/* Header */}
      <div className="flex justify-between items-start border-b border-slate-200 pb-8 mb-8">
        <div>
          {data.businessInfo.logo && (
            <img
              src={data.businessInfo.logo}
              alt="Company Logo"
              className="h-16 object-contain mb-4"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            {data.businessInfo.name || "Your Company"}
          </h1>
          <p className="text-sm text-slate-500 whitespace-pre-wrap">
            {data.businessInfo.address}
          </p>
          {data.businessInfo.gstNumber && (
            <p className="text-sm text-slate-500 mt-1">
              GST: {data.businessInfo.gstNumber}
            </p>
          )}
          <div className="mt-2 text-sm text-slate-500">
            {data.businessInfo.email && <p>{data.businessInfo.email}</p>}
            {data.businessInfo.phone && <p>{data.businessInfo.phone}</p>}
            {data.businessInfo.website && <p>{data.businessInfo.website}</p>}
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-4xl font-light text-slate-400 mb-4 tracking-wider uppercase">
            Invoice
          </h2>
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-semibold text-slate-700">Invoice No:</span>{" "}
              {data.invoiceNumber}
            </p>
            <p>
              <span className="font-semibold text-slate-700">Date:</span>{" "}
              {data.date}
            </p>
            <p>
              <span className="font-semibold text-slate-700">Due Date:</span>{" "}
              {data.dueDate}
            </p>
            {data.poNumber && (
              <p>
                <span className="font-semibold text-slate-700">PO Number:</span>{" "}
                {data.poNumber}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bill To */}
      <div className="mb-10">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3 border-b border-slate-200 inline-block pb-1">
          Billed To
        </h3>
        <p className="font-semibold text-lg text-slate-900">
          {data.clientInfo.name || "Client Name"}
        </p>
        {data.clientInfo.company && (
          <p className="text-slate-700">{data.clientInfo.company}</p>
        )}
        <p className="text-slate-500 text-sm whitespace-pre-wrap mt-1">
          {data.clientInfo.address}
        </p>
        {data.clientInfo.gstNumber && (
          <p className="text-slate-500 text-sm mt-1">
            GST: {data.clientInfo.gstNumber}
          </p>
        )}
        <div className="mt-1 text-sm text-slate-500">
          {data.clientInfo.email && <p>{data.clientInfo.email}</p>}
          {data.clientInfo.phone && <p>{data.clientInfo.phone}</p>}
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-slate-900">
              <th className="py-3 text-sm font-bold text-slate-900 uppercase">
                Item
              </th>
              <th className="py-3 text-sm font-bold text-slate-900 uppercase text-right">
                Qty
              </th>
              <th className="py-3 text-sm font-bold text-slate-900 uppercase text-right">
                Rate
              </th>
              <th className="py-3 text-sm font-bold text-slate-900 uppercase text-right">
                Tax %
              </th>
              <th className="py-3 text-sm font-bold text-slate-900 uppercase text-right">
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {data.items.map((item, index) => (
              <tr key={item.id || index}>
                <td className="py-4 pr-4">
                  <p className="font-medium text-slate-900">
                    {item.name || "Item Name"}
                  </p>
                  {item.description && (
                    <p className="text-sm text-slate-500 mt-1">
                      {item.description}
                    </p>
                  )}
                </td>
                <td className="py-4 text-right align-top">{item.quantity}</td>
                <td className="py-4 text-right align-top">
                  {formatCurrency(item.unitPrice, data.currency)}
                </td>
                <td className="py-4 text-right align-top">
                  {item.taxPercent}%
                </td>
                <td className="py-4 text-right align-top font-medium">
                  {formatCurrency(item.amount, data.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-64 space-y-3 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal:</span>
            <span>{formatCurrency(data.subtotal, data.currency)}</span>
          </div>
          {data.totalDiscount > 0 && (
            <div className="flex justify-between text-red-600">
              <span>Discount:</span>
              <span>-{formatCurrency(data.totalDiscount, data.currency)}</span>
            </div>
          )}
          {data.totalTax > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>Tax:</span>
              <span>{formatCurrency(data.totalTax, data.currency)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-lg text-slate-900 border-t-2 border-slate-900 pt-3 mt-3">
            <span>Total:</span>
            <span>{formatCurrency(data.grandTotal, data.currency)}</span>
          </div>
        </div>
      </div>

      {/* Notes & Terms */}
      <div className="border-t border-slate-200 pt-8 flex gap-12">
        {data.notes && (
          <div className="flex-1">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">
              Notes
            </h4>
            <p className="text-sm text-slate-600 whitespace-pre-wrap">
              {data.notes}
            </p>
          </div>
        )}
        {data.terms && (
          <div className="flex-1">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">
              Terms & Conditions
            </h4>
            <p className="text-sm text-slate-600 whitespace-pre-wrap">
              {data.terms}
            </p>
          </div>
        )}
      </div>

      {/* QR Code / Signature */}
      <div className="mt-12 flex justify-between items-end">
        <div>
          {data.qrCode && (
            <div className="text-center">
              <img
                src={data.qrCode}
                alt="Payment QR Code"
                className="w-24 h-24 mx-auto mb-2"
              />
              <p className="text-xs text-slate-500">Scan to pay</p>
            </div>
          )}
        </div>
        {data.signature && (
          <div className="text-center">
            <img
              src={data.signature}
              alt="Signature"
              className="h-16 object-contain mb-2"
            />
            <div className="w-48 border-t border-slate-300"></div>
            <p className="text-sm text-slate-500 mt-2">Authorized Signature</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MinimalTemplate;
