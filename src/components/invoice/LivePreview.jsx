import MinimalTemplate from "./templates/MinimalTemplate";
import IndianGSTTemplate from "./templates/IndianGSTTemplate";
import ModernSaaSTemplate from "./templates/ModernSaaSTemplate";
import CorporateTemplate from "./templates/CorporateTemplate";
import CreativeAgencyTemplate from "./templates/CreativeAgencyTemplate";
import { useRef, useState, useEffect } from "react";
import { Download, Printer } from "lucide-react";
import { useReactToPrint } from "react-to-print";
import toast from "react-hot-toast";

const LivePreview = ({ invoice }) => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [contentHeight, setContentHeight] = useState(1122);

  const handlePrint = useReactToPrint({
    contentRef: contentRef,
    documentTitle: `Invoice_${invoice.invoiceNumber}`,
  });

  useEffect(() => {
    if (!containerRef.current) return;
    
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        if (entry.target === containerRef.current) {
          const { width } = entry.contentRect;
          const newScale = Math.min(1, width / 794);
          setScale(newScale);
        } else if (entry.target === contentRef.current) {
          setContentHeight(entry.contentRect.height);
        }
      }
    });

    observer.observe(containerRef.current);
    
    if (contentRef.current) {
      observer.observe(contentRef.current);
    }
    
    return () => observer.disconnect();
  }, [invoice.templateId]); // Re-observe if template changes might affect ref mounting though not strictly necessary since ref persists

  return (
    <div className="flex flex-col h-full bg-slate-100/50 dark:bg-slate-900/30 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex justify-between items-center">
        <h2 className="font-semibold text-slate-900 dark:text-white">
          Live Preview
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-lg transition-colors"
            title="Print"
          >
            <Printer size={18} />
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 overflow-auto p-4 sm:p-8 bg-slate-200/50 dark:bg-slate-950/50 flex justify-center"
      >
        <div style={{ width: 794 * scale, height: contentHeight * scale }}>
          <div
            ref={contentRef}
            id="print-wrapper"
            className="origin-top-left"
            style={{
              width: "794px",
              transform: `scale(${scale})`,
            }}
          >
            {invoice.templateId === "indian-gst" ? (
              <IndianGSTTemplate data={invoice} />
            ) : invoice.templateId === "modern-saas" ? (
              <ModernSaaSTemplate data={invoice} />
            ) : invoice.templateId === "corporate" ? (
              <CorporateTemplate data={invoice} />
            ) : invoice.templateId === "creative-agency" ? (
              <CreativeAgencyTemplate data={invoice} />
            ) : (
              <MinimalTemplate data={invoice} />
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            background: white !important;
          }
          #print-wrapper {
            transform: none !important;
            width: 210mm !important;
          }
          #invoice-preview {
            width: 210mm !important;
            min-height: 297mm !important;
            transform: none !important;
            margin: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LivePreview;
