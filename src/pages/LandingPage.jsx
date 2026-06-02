import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  LayoutTemplate,
  Smartphone,
  Download,
  Shield,
} from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Create professional invoices in under 60 seconds with our intuitive interface.",
  },
  {
    icon: LayoutTemplate,
    title: "Premium Templates",
    desc: "Choose from multiple beautiful, modern templates that impress clients.",
  },
  {
    icon: Download,
    title: "Instant PDF Export",
    desc: "Generate pixel-perfect PDF invoices instantly without any watermarks.",
  },
  {
    icon: Shield,
    title: "Local Storage",
    desc: "Your data never leaves your browser. Secure, fast, and completely private.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    desc: "Create and send invoices on the go. Works perfectly on any device.",
  },
  {
    icon: CheckCircle2,
    title: "GST Ready",
    desc: "Built-in support for Indian GST, IGST, CGST, and SGST calculations.",
  },
];

const LandingPage = () => {
  return (
    <div className="pt-20 pb-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900 dark:text-white">
            Create Professional Invoices in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-fuchsia-500">
              Seconds
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            The modern, beautiful, and fastest way to generate invoices for your
            business. No sign-up required, 100% free, and completely private.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/signup"
              className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-primary-500/30 flex items-center justify-center gap-2"
            >
              Start Creating Now <ArrowRight size={20} />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-xl font-semibold text-lg transition-all shadow-sm flex items-center justify-center gap-2"
            >
              Log in to Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Stunning Abstract Dashboard Visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.4 }}
          className="mt-24 relative mx-auto max-w-5xl h-64 md:h-96 w-full flex items-center justify-center perspective-1000"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20 pointer-events-none" />

          {/* Main Floating Card */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute z-10 w-[80%] md:w-[60%] h-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-3xl border border-white/40 dark:border-slate-700/50 shadow-2xl p-6 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-[-50%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary-400/20 blur-3xl pointer-events-none" />
            <div className="absolute bottom-[-50%] right-[-10%] w-[60%] h-[60%] rounded-full bg-fuchsia-400/20 blur-3xl pointer-events-none" />

            <div className="w-full flex justify-between items-center mb-6 border-b border-slate-200/50 dark:border-slate-700/50 pb-4">
              <div className="w-1/3 h-6 bg-slate-200 dark:bg-slate-800 rounded-full animate-pulse"></div>
              <div className="w-1/4 h-8 bg-primary-500/10 rounded-lg animate-pulse"></div>
            </div>

            <div className="space-y-4 flex-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center w-full"
                >
                  <div className="w-1/2 h-4 bg-slate-100 dark:bg-slate-800/80 rounded-full"></div>
                  <div className="w-1/6 h-4 bg-slate-200 dark:bg-slate-700/80 rounded-full"></div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-6 border-t border-slate-200/50 dark:border-slate-700/50 flex justify-between items-center">
              <div className="w-1/4 h-5 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              <div className="w-1/3 h-8 bg-primary-500 rounded-xl"></div>
            </div>
          </motion.div>

          {/* Floating Accents */}
          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, 5, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute left-[5%] bottom-[10%] z-20 w-32 h-32 glass rounded-2xl flex items-center justify-center border border-white/50 dark:border-slate-700/50 shadow-xl"
          >
            <CheckCircle2
              size={40}
              className="text-green-500 shadow-green-500/20 drop-shadow-lg"
            />
          </motion.div>

          <motion.div
            animate={{ y: [-15, 15, -15], rotate: [0, -5, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute right-[5%] top-[10%] z-0 w-40 h-48 glass rounded-2xl p-4 flex flex-col gap-3 border border-white/50 dark:border-slate-700/50 shadow-xl"
          >
            <div className="w-8 h-8 rounded-full bg-fuchsia-500/20 flex items-center justify-center text-fuchsia-600 mb-2">
              <Zap size={16} />
            </div>
            <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            <div className="w-3/4 h-3 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            <div className="mt-auto w-full h-10 bg-primary-500/10 rounded-xl"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Everything you need to get paid faster
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Powerful features designed to make invoicing the easiest part of
              your business.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  className="glass-card p-8 rounded-2xl hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-6">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-600 dark:bg-primary-900 -z-20" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMGgyMHYyMEgweiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIyIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10" />

        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to upgrade your invoicing?
          </h2>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Join thousands of freelancers and businesses who trust InvoiceGen
            for their billing needs.
          </p>
          <Link
            to="/signup"
            className="inline-flex px-8 py-4 bg-white text-primary-600 hover:bg-slate-50 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 items-center justify-center gap-2"
          >
            Create Your Account <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
