import { motion } from "framer-motion";
import { useInvoiceStore } from "../store/useInvoiceStore";
import { useClientStore } from "../store/useClientStore";
import { useSettingsStore } from "../store/useSettingsStore";
import { formatCurrency } from "../utils/calculations";
import {
  FileText,
  IndianRupee,
  Users,
  TrendingUp,
  Plus,
  ArrowRight,
  Clock,
  FilePlus2,
  Settings as SettingsIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { invoices } = useInvoiceStore();
  const { clients } = useClientStore();
  const { settings } = useSettingsStore();

  const totalInvoices = invoices.length;
  const paidInvoices = invoices.filter((i) => i.status === "Paid");
  const pendingInvoices = invoices.filter(
    (i) => i.status === "Pending" || i.status === "Overdue",
  );
  const totalRevenue = paidInvoices.reduce(
    (acc, curr) => acc + curr.grandTotal,
    0,
  );
  const pendingRevenue = pendingInvoices.reduce(
    (acc, curr) => acc + curr.grandTotal,
    0,
  );

  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue, settings.defaultCurrency),
      icon: IndianRupee,
      color:
        "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    },
    {
      title: "Pending Amount",
      value: formatCurrency(pendingRevenue, settings.defaultCurrency),
      icon: Clock,
      color:
        "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    },
    {
      title: "Total Invoices",
      value: totalInvoices.toString(),
      icon: FileText,
      color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    },
    {
      title: "Total Clients",
      value: clients.length.toString(),
      icon: Users,
      color:
        "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    },
  ];

  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Welcome back! Here's what's happening with your business today.
          </p>
        </div>
        <Link
          to="/app/create"
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-md flex items-center gap-2"
        >
          <Plus size={18} />
          Create Invoice
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <Icon size={24} />
                </div>
                <TrendingUp size={20} className="text-slate-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
                  {stat.title}
                </p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Invoices
            </h2>
            <Link
              to="/app/invoices"
              className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline flex items-center gap-1"
            >
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="px-6 py-4 font-medium">Invoice No</th>
                  <th className="px-6 py-4 font-medium">Client</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Amount</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {recentInvoices.length > 0 ? (
                  recentInvoices.map((invoice) => (
                    <tr
                      key={invoice.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">
                        {invoice.invoiceNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                        {invoice.clientInfo.name || "Unknown Client"}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                        {invoice.date}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">
                        {formatCurrency(invoice.grandTotal, invoice.currency)}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            invoice.status === "Paid"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : invoice.status === "Pending"
                                ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                                : invoice.status === "Overdue"
                                  ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                  : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
                          }`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-slate-500 dark:text-slate-400"
                    >
                      No invoices created yet.
                      <Link
                        to="/app/create"
                        className="text-primary-600 dark:text-primary-400 ml-1 hover:underline"
                      >
                        Create your first invoice
                      </Link>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Quick Actions
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <Link
              to="/app/create"
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-all group"
            >
              <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg group-hover:scale-110 transition-transform">
                <FilePlus2 size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Create New Invoice
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Start from a blank template
                </p>
              </div>
            </Link>
            <Link
              to="/app/clients"
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-purple-500 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-all group"
            >
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg group-hover:scale-110 transition-transform">
                <Users size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Add New Client
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Save client details for later
                </p>
              </div>
            </Link>
            <Link
              to="/app/settings"
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-500 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group"
            >
              <div className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg group-hover:scale-110 transition-transform">
                <SettingsIcon size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Update Settings
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Configure tax and business details
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
