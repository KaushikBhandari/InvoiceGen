import { formatCurrency } from "../../../utils/calculations";

const IndianGSTTemplate = ({ data }) => {
  return (
    <div
      className="bg-white p-8 sm:p-12 min-h-[1122px] w-full max-w-[794px] mx-auto text-slate-900 shadow-sm font-sans border-t-8 border-indigo-700"
      id="invoice-preview"
    >
      {/* Header */}
      <div className="text-center mb-6 border-b-2 border-indigo-700 pb-6">
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest">
          Tax Invoice
        </h1>
        <p className="text-sm text-slate-500">(Original for Recipient)</p>
      </div>

      <div className="flex justify-between items-start mb-8">
        <div className="w-1/2 pr-4 border-r border-slate-300">
          <h2 className="text-xs font-bold text-slate-500 uppercase mb-2">
            Billed By
          </h2>
          {data.businessInfo.logo && (
            <img
              src={data.businessInfo.logo}
              alt="Company Logo"
              className="h-12 object-contain mb-2"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
          <h3 className="text-xl font-bold text-slate-900 mb-1">
            {data.businessInfo.name || "Your Company"}
          </h3>
          <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
            {data.businessInfo.address}
          </p>
          {data.businessInfo.gstNumber && (
            <p className="text-sm font-semibold text-slate-900 mt-2">
              GSTIN/UIN: {data.businessInfo.gstNumber}
            </p>
          )}
          <div className="mt-2 text-sm text-slate-600">
            {data.businessInfo.email && <p>Email: {data.businessInfo.email}</p>}
            {data.businessInfo.phone && <p>Phone: {data.businessInfo.phone}</p>}
          </div>
        </div>

        <div className="w-1/2 pl-6">
          <div className="grid grid-cols-2 gap-y-4 text-sm">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Invoice No.
              </p>
              <p className="font-semibold text-slate-900">
                {data.invoiceNumber}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">Date</p>
              <p className="font-semibold text-slate-900">{data.date}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Due Date
              </p>
              <p className="font-medium text-slate-700">{data.dueDate}</p>
            </div>
            {data.poNumber && (
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">
                  PO Number
                </p>
                <p className="font-medium text-slate-700">{data.poNumber}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bill To */}
      <div className="mb-8 p-4 bg-slate-50 border border-slate-200 rounded-lg">
        <h2 className="text-xs font-bold text-slate-500 uppercase mb-2 border-b border-slate-200 pb-2">
          Billed To
        </h2>
        <p className="font-bold text-lg text-slate-900">
          {data.clientInfo.name || "Client Name"}
        </p>
        {data.clientInfo.company && (
          <p className="text-slate-800 font-medium">
            {data.clientInfo.company}
          </p>
        )}
        <p className="text-slate-600 text-sm whitespace-pre-wrap mt-1">
          {data.clientInfo.address}
        </p>
        {data.clientInfo.gstNumber && (
          <p className="text-sm font-semibold text-slate-900 mt-2">
            GSTIN/UIN: {data.clientInfo.gstNumber}
          </p>
        )}
      </div>

      {/* Items Table */}
      <div className="mb-8 border border-slate-300 rounded-lg overflow-hidden">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-indigo-700 text-white">
              <th className="py-2 px-3 font-semibold border-r border-indigo-600 w-12 text-center">
                S.No
              </th>
              <th className="py-2 px-3 font-semibold border-r border-indigo-600">
                Description of Goods/Services
              </th>
              <th className="py-2 px-3 font-semibold border-r border-indigo-600 text-right w-16">
                Qty
              </th>
              <th className="py-2 px-3 font-semibold border-r border-indigo-600 text-right w-24">
                Rate
              </th>
              <th className="py-2 px-3 font-semibold border-r border-indigo-600 text-right w-20">
                GST %
              </th>
              <th className="py-2 px-3 font-semibold text-right w-28">
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {data.items.map((item, index) => (
              <tr key={item.id || index} className="even:bg-slate-50">
                <td className="py-3 px-3 text-center border-r border-slate-200 text-slate-500">
                  {index + 1}
                </td>
                <td className="py-3 px-3 border-r border-slate-200">
                  <p className="font-semibold text-slate-900">
                    {item.name || "Item Name"}
                  </p>
                  {item.description && (
                    <p className="text-xs text-slate-500 mt-1">
                      {item.description}
                    </p>
                  )}
                </td>
                <td className="py-3 px-3 text-right border-r border-slate-200">
                  {item.quantity}
                </td>
                <td className="py-3 px-3 text-right border-r border-slate-200">
                  {formatCurrency(item.unitPrice, data.currency)}
                </td>
                <td className="py-3 px-3 text-right border-r border-slate-200">
                  {item.taxPercent}%
                </td>
                <td className="py-3 px-3 text-right font-medium text-slate-900">
                  {formatCurrency(item.amount, data.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tax Summary & Totals */}
      <div className="flex justify-between items-start mb-8 gap-8">
        <div className="w-1/2">
          {/* Bank Details could go here */}
          {data.qrCode && (
            <div className="mb-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">
                Scan & Pay
              </h4>
              <img
                src={data.qrCode}
                alt="UPI QR"
                className="w-24 h-24 border border-slate-200 rounded p-1"
              />
            </div>
          )}
        </div>

        <div className="w-1/2 border border-slate-300 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-2 px-4 text-slate-600">
                  Total Taxable Value
                </td>
                <td className="py-2 px-4 text-right font-medium">
                  {formatCurrency(
                    data.subtotal - data.totalDiscount,
                    data.currency,
                  )}
                </td>
              </tr>
              {data.cgst > 0 && (
                <tr>
                  <td className="py-2 px-4 text-slate-600">Add: CGST</td>
                  <td className="py-2 px-4 text-right">
                    {formatCurrency(data.cgst, data.currency)}
                  </td>
                </tr>
              )}
              {data.sgst > 0 && (
                <tr>
                  <td className="py-2 px-4 text-slate-600">Add: SGST</td>
                  <td className="py-2 px-4 text-right">
                    {formatCurrency(data.sgst, data.currency)}
                  </td>
                </tr>
              )}
              {data.cgst === 0 && data.sgst === 0 && data.igst > 0 && (
                <tr>
                  <td className="py-2 px-4 text-slate-600">Add: IGST</td>
                  <td className="py-2 px-4 text-right">
                    {formatCurrency(data.igst, data.currency)}
                  </td>
                </tr>
              )}
              <tr className="bg-indigo-50">
                <td className="py-3 px-4 font-bold text-indigo-900">
                  Grand Total
                </td>
                <td className="py-3 px-4 text-right font-bold text-indigo-900 text-lg">
                  {formatCurrency(data.grandTotal, data.currency)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Notes & Auth */}
      <div className="flex justify-between items-end mt-auto pt-8 border-t border-slate-200">
        <div className="w-2/3 pr-8 space-y-4">
          {data.notes && (
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">
                Notes
              </h4>
              <p className="text-xs text-slate-700 whitespace-pre-wrap">
                {data.notes}
              </p>
            </div>
          )}
          {data.terms && (
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">
                Terms & Conditions
              </h4>
              <p className="text-xs text-slate-700 whitespace-pre-wrap">
                {data.terms}
              </p>
            </div>
          )}
          <p className="text-[10px] text-slate-400 mt-4">
            This is a computer generated invoice.
          </p>
        </div>

        <div className="w-1/3 text-center">
          <p className="text-xs font-bold text-slate-700 mb-8">
            For {data.businessInfo.name || "Company Name"}
          </p>
          {data.signature && (
            <img
              src={data.signature}
              alt="Signature"
              className="h-12 mx-auto mb-2 object-contain"
            />
          )}
          <div className="border-t border-slate-400 mx-4 pt-2">
            <p className="text-xs text-slate-500">Authorized Signatory</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndianGSTTemplate;
