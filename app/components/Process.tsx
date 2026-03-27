"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Free AI Audit",
    description: "We analyze your current setup and map exactly where you're losing revenue to slow pages and manual support.",
  },
  {
    number: "02",
    title: "Custom Blueprint",
    description: "You receive a tailored architecture plan — storefront, AI training data strategy, and conversion roadmap.",
  },
  {
    number: "03",
    title: "Rapid Build",
    description: "4–6 weeks to a live, tested storefront with your AI support chatbot fully trained on your catalog.",
  },
  {
    number: "04",
    title: "Launch + Optimize",
    description: "We go live, monitor conversions, and iterate. You focus on fulfillment; we handle the tech.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 relative bg-[#050a12]/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-green-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            How It Works
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            From Audit to{" "}
            <span className="text-gradient">Revenue in 6 Weeks.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, borderColor: "rgba(100,116,139,0.6)" }}
              className="relative z-10 p-6 rounded-2xl border border-slate-800 bg-[#0d1520] transition-colors duration-300"
            >
              <div className="text-5xl font-black text-slate-800/80 mb-4 font-mono">{step.number}</div>
              <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
