"use client";

import { motion, Variants } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-[#020408] to-purple-950/30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-blue-600/12 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <motion.div
        className="max-w-3xl mx-auto text-center relative"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p className="text-blue-400 text-sm font-semibold uppercase tracking-[0.2em] mb-6">
          Limited Spots Available
        </p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
          Your Competitors{" "}
          <span className="text-gradient">Are Already</span>{" "}
          Using AI.
        </h2>
        <p className="text-slate-400 text-xl leading-relaxed mb-10">
          The window to differentiate is shrinking. Every month without AI-powered support and a fast storefront is revenue handed to someone else.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <motion.a
            href="#contact"
            id="bottom-cta-primary"
            className="btn-primary px-10 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg w-full sm:w-auto text-center"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59,130,246,0.4)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            Book a Free AI Audit →
          </motion.a>
          <motion.a
            href="#demo"
            id="bottom-cta-demo"
            className="px-10 py-4 rounded-xl border border-slate-700 text-slate-300 font-medium text-lg w-full sm:w-auto text-center"
            whileHover={{ borderColor: "rgba(100,116,139,0.8)", color: "#fff" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            See the Demo First
          </motion.a>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-600">
          {["No upfront payment required", "Audit delivered in 24hrs", "Cancel anytime if not satisfied"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
