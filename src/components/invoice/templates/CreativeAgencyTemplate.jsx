import { formatCurrency } from "../../../utils/calculations";

const CreativeAgencyTemplate = ({ data }) => {
  return (
    <div
      className="bg-[#121212] p-0 min-h-[1122px] w-full max-w-[794px] mx-auto text-slate-300 font-sans shadow-lg relative overflow-hidden"
      id="invoice-preview"
    >
      {/* Abstract Design Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-fuchsia-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 translate-y-1/2 -translate-x-1/2"></div>

      <div className="p-12 relative z-10 flex flex-col h-full min-h-[1122px]">
        {/* Header Block */}
        <div className="flex justify-between items-start mb-16">
          <div className="flex-1">
            {data.businessInfo.logo && (
              <img
                src={data.businessInfo.logo}
                alt="Company Logo"
                className="h-14 object-contain mb-2"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            )}
            <h1 className="text-3xl font-black text-white tracking-tighter">
              {data.businessInfo.name || "Your Company"}
            </h1>
            <div className="h-1 w-12 bg-fuchsia-500 mb-6"></div>
            <p className="text-sm text-slate-400 whitespace-pre-wrap">
              {data.businessInfo.address}
            </p>
          </div>

          <div className="text-right">
            <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-violet-500 mb-2 opacity-50 uppercase">
              Invoice
            </h2>
            <p className="text-xl font-bold text-white tracking-widest">
              {data.invoiceNumber}
            </p>
            <p className="text-sm text-slate-400 mt-2">{data.date}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-12 mb-16">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-fuchsia-500 text-xs font-bold uppercase tracking-widest mb-4">
              Invoice To
            </h3>
            <p className="text-2xl font-bold text-white mb-1">
              {data.clientInfo.name || "Client Name"}
            </p>
            {data.clientInfo.company && (
              <p className="text-slate-300 font-medium mb-3">
                {data.clientInfo.company}
              </p>
            )}
            <p className="text-sm text-slate-400 whitespace-pre-wrap">
              {data.clientInfo.address}
            </p>
            <p className="text-sm text-slate-400 mt-2">
              {data.clientInfo.email}
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col justify-center space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Due Date</span>
              <span className="text-white font-bold">{data.dueDate}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Terms</span>
              <span className="text-white font-bold">
                {data.paymentTerms || "Net 30"}
              </span>
            </div>
            {data.poNumber && (
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">PO Number</span>
                <span className="text-white font-bold">{data.poNumber}</span>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Table */}
        <div className="mb-12 flex-1">
          <div className="grid grid-cols-12 gap-4 pb-4 border-b border-white/20 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <div className="col-span-6">Service & Description</div>
            <div className="col-span-2 text-right">Qty / Hrs</div>
            <div className="col-span-2 text-right">Rate</div>
            <div className="col-span-2 text-right">Amount</div>
          </div>

          <div className="py-4 space-y-6">
            {data.items.map((item, index) => (
              <div
                key={item.id || index}
                className="grid grid-cols-12 gap-4 items-start group"
              >
                <div className="col-span-6">
                  <p className="text-lg font-bold text-white group-hover:text-fuchsia-400 transition-colors">
                    {item.name || "Creative Service"}
                  </p>
                  {item.description && (
                    <p className="text-sm text-slate-500 mt-1">
                      {item.description}
                    </p>
                  )}
                </div>
                <div className="col-span-2 text-right font-medium text-slate-300 pt-1">
                  {item.quantity}
                </div>
                <div className="col-span-2 text-right font-medium text-slate-300 pt-1">
                  {formatCurrency(item.unitPrice, data.currency)}
                </div>
                <div className="col-span-2 text-right font-bold text-white pt-1">
                  {formatCurrency(item.amount, data.currency)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals & Footer Grid */}
        <div className="grid grid-cols-12 gap-12 border-t border-white/20 pt-12 mt-auto">
          <div className="col-span-7 space-y-6">
            {data.notes && (
              <div>
                <h4 className="text-fuchsia-500 text-xs font-bold uppercase tracking-widest mb-2">
                  Project Notes
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {data.notes}
                </p>
              </div>
            )}

            <div className="flex gap-6 items-end mt-8">
              {data.qrCode && (
                <div className="bg-white p-2 rounded-xl">
                  <img src={data.qrCode} alt="QR" className="w-20 h-20" />
                </div>
              )}
              {data.signature && (
                <div>
                  <img
                    src={data.signature}
                    alt="Sign"
                    className="h-12 object-contain filter invert brightness-0 opacity-80"
                  />
                  <p className="text-xs text-slate-500 mt-2">
                    Authorized Signature
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-5 bg-white/5 p-6 rounded-2xl border border-white/10 h-fit">
            <div className="space-y-4">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-white">
                  {formatCurrency(data.subtotal, data.currency)}
                </span>
              </div>
              {data.totalDiscount > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span>Discount</span>
                  <span className="text-fuchsia-400">
                    -{formatCurrency(data.totalDiscount, data.currency)}
                  </span>
                </div>
              )}
              {data.totalTax > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span>Tax</span>
                  <span className="text-white">
                    {formatCurrency(data.totalTax, data.currency)}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center pt-6 mt-6 border-t border-white/20">
                <span className="text-lg font-bold text-white uppercase tracking-widest">
                  Total
                </span>
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-violet-500">
                  {formatCurrency(data.grandTotal, data.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeAgencyTemplate;
