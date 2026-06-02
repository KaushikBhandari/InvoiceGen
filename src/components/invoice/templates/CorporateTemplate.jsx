import { formatCurrency } from "../../../utils/calculations";

const CorporateTemplate = ({ data }) => {
  return (
    <div
      className="bg-white p-8 sm:p-12 min-h-[1122px] w-full max-w-[794px] mx-auto text-slate-800 shadow-sm font-sans border border-slate-200"
      id="invoice-preview"
    >
      {/* Header */}
      <div className="flex justify-between items-start border-b-4 border-slate-800 pb-8 mb-8">
        <div className="w-1/2">
          {data.businessInfo.logo && (
            <img
              src={data.businessInfo.logo}
              alt="Company Logo"
              className="h-14 object-contain mb-2"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
          <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
            {data.businessInfo.name || "Your Company"}
          </h1>
          <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
            {data.businessInfo.address}
          </p>
          <div className="mt-4 text-sm text-slate-600">
            {data.businessInfo.email && (
              <p>
                <span className="font-semibold text-slate-800">Email:</span>{" "}
                {data.businessInfo.email}
              </p>
            )}
            {data.businessInfo.phone && (
              <p>
                <span className="font-semibold text-slate-800">Phone:</span>{" "}
                {data.businessInfo.phone}
              </p>
            )}
            {data.businessInfo.gstNumber && (
              <p>
                <span className="font-semibold text-slate-800">Tax ID:</span>{" "}
                {data.businessInfo.gstNumber}
              </p>
            )}
          </div>
        </div>

        <div className="w-1/2 text-right">
          <h2 className="text-4xl font-light text-slate-400 uppercase tracking-widest mb-6">
            Invoice
          </h2>
          <table className="ml-auto text-sm text-left border-collapse border border-slate-300">
            <tbody>
              <tr>
                <td className="bg-slate-100 font-bold px-3 py-1.5 border border-slate-300">
                  Invoice No.
                </td>
                <td className="px-3 py-1.5 border border-slate-300 text-right">
                  {data.invoiceNumber}
                </td>
              </tr>
              <tr>
                <td className="bg-slate-100 font-bold px-3 py-1.5 border border-slate-300">
                  Date
                </td>
                <td className="px-3 py-1.5 border border-slate-300 text-right">
                  {data.date}
                </td>
              </tr>
              <tr>
                <td className="bg-slate-100 font-bold px-3 py-1.5 border border-slate-300">
                  Due Date
                </td>
                <td className="px-3 py-1.5 border border-slate-300 text-right font-semibold">
                  {data.dueDate}
                </td>
              </tr>
              {data.poNumber && (
                <tr>
                  <td className="bg-slate-100 font-bold px-3 py-1.5 border border-slate-300">
                    PO Number
                  </td>
                  <td className="px-3 py-1.5 border border-slate-300 text-right">
                    {data.poNumber}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bill To */}
      <div className="mb-10">
        <h3 className="bg-slate-800 text-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest inline-block mb-4">
          Bill To
        </h3>
        <div className="pl-4 border-l-2 border-slate-800">
          <p className="font-bold text-lg text-slate-900">
            {data.clientInfo.name || "Client Name"}
          </p>
          {data.clientInfo.company && (
            <p className="font-semibold text-slate-700">
              {data.clientInfo.company}
            </p>
          )}
          <p className="text-slate-600 text-sm mt-1 whitespace-pre-wrap">
            {data.clientInfo.address}
          </p>
          {data.clientInfo.email && (
            <p className="text-slate-600 text-sm mt-1">
              {data.clientInfo.email}
            </p>
          )}
          {data.clientInfo.gstNumber && (
            <p className="text-slate-600 text-sm mt-1">
              Tax ID: {data.clientInfo.gstNumber}
            </p>
          )}
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-10">
        <table className="w-full text-left text-sm border-collapse border border-slate-300">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-300">
              <th className="py-2 px-3 font-bold text-slate-800 uppercase border-r border-slate-300 w-12 text-center">
                #
              </th>
              <th className="py-2 px-3 font-bold text-slate-800 uppercase border-r border-slate-300">
                Description
              </th>
              <th className="py-2 px-3 font-bold text-slate-800 uppercase border-r border-slate-300 text-right w-20">
                Qty
              </th>
              <th className="py-2 px-3 font-bold text-slate-800 uppercase border-r border-slate-300 text-right w-28">
                Unit Price
              </th>
              <th className="py-2 px-3 font-bold text-slate-800 uppercase text-right w-32">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, index) => (
              <tr
                key={item.id || index}
                className="border-b border-slate-200 last:border-b-0 even:bg-slate-50"
              >
                <td className="py-3 px-3 text-center border-r border-slate-300 text-slate-500">
                  {index + 1}
                </td>
                <td className="py-3 px-3 border-r border-slate-300">
                  <p className="font-bold text-slate-800">
                    {item.name || "Item Description"}
                  </p>
                  {item.description && (
                    <p className="text-xs text-slate-500 mt-1">
                      {item.description}
                    </p>
                  )}
                </td>
                <td className="py-3 px-3 text-right border-r border-slate-300">
                  {item.quantity}
                </td>
                <td className="py-3 px-3 text-right border-r border-slate-300">
                  {formatCurrency(item.unitPrice, data.currency)}
                </td>
                <td className="py-3 px-3 text-right font-bold text-slate-800">
                  {formatCurrency(item.amount, data.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-between items-start mb-12">
        <div className="w-1/2">
          {data.qrCode && (
            <div>
              <p className="text-xs font-bold text-slate-800 uppercase mb-2">
                Payment QR
              </p>
              <img
                src={data.qrCode}
                alt="UPI QR"
                className="w-24 h-24 border border-slate-300 p-1"
              />
            </div>
          )}
        </div>

        <div className="w-1/2">
          <table className="w-full text-sm border-collapse border border-slate-300 ml-auto max-w-sm">
            <tbody>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-700 border-b border-slate-200">
                  Subtotal
                </td>
                <td className="py-2 px-3 text-right border-b border-slate-200">
                  {formatCurrency(data.subtotal, data.currency)}
                </td>
              </tr>
              {data.totalDiscount > 0 && (
                <tr>
                  <td className="py-2 px-3 font-semibold text-slate-700 border-b border-slate-200">
                    Discount
                  </td>
                  <td className="py-2 px-3 text-right border-b border-slate-200 text-red-600">
                    -{formatCurrency(data.totalDiscount, data.currency)}
                  </td>
                </tr>
              )}
              {data.totalTax > 0 && (
                <tr>
                  <td className="py-2 px-3 font-semibold text-slate-700 border-b border-slate-200">
                    Tax
                  </td>
                  <td className="py-2 px-3 text-right border-b border-slate-200">
                    {formatCurrency(data.totalTax, data.currency)}
                  </td>
                </tr>
              )}
              <tr className="bg-slate-800 text-white">
                <td className="py-3 px-3 font-bold uppercase tracking-wider">
                  Total Due
                </td>
                <td className="py-3 px-3 text-right font-bold text-lg">
                  {formatCurrency(data.grandTotal, data.currency)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t-2 border-slate-300 pt-6 mt-auto">
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <h4 className="font-bold text-slate-800 uppercase mb-2">
              Terms & Conditions
            </h4>
            <p className="text-slate-600 whitespace-pre-wrap text-xs">
              {data.terms || "Payment is due within the terms specified."}
            </p>
          </div>
          {data.notes && (
            <div>
              <h4 className="font-bold text-slate-800 uppercase mb-2">Notes</h4>
              <p className="text-slate-600 whitespace-pre-wrap text-xs">
                {data.notes}
              </p>
            </div>
          )}
        </div>
      </div>

      {data.signature && (
        <div className="mt-8 text-right flex flex-col items-end">
          <img
            src={data.signature}
            alt="Signature"
            className="h-16 mb-2 object-contain"
          />
          <div className="border-t border-slate-800 w-48 text-center pt-1">
            <p className="text-xs font-bold text-slate-800">
              Authorized Signature
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CorporateTemplate;
