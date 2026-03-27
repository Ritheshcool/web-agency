"use client";

import { motion } from "framer-motion";

const results = [
  { metric: "3.2×", label: "Average Revenue Uplift", description: "Clients see this within 90 days of launch", color: "text-blue-400" },
  { metric: "67%", label: "Support Ticket Reduction", description: "AI resolves queries before humans see them", color: "text-purple-400" },
  { metric: "< 1.2s", label: "Page Load Time", description: "Optimized for Core Web Vitals globally", color: "text-cyan-400" },
  { metric: "4.7×", label: "Lead Conversion Rate", description: "vs. static contact form baselines", color: "text-green-400" },
];

const testimonials = [
  {
    id: "testimonial-1",
    quote: "The AI chatbot they built handles 70% of our customer queries. We went from 5 support staff to 2 in three months — and CSAT went up.",
    name: "Arjun Mehta",
    role: "Founder, TechKart India",
    avatar: "AM",
    avatarBg: "from-blue-600 to-cyan-500",
  },
  {
    id: "testimonial-2",
    quote: "Site speed went from 4.8s to 1.1s. Google Ads cost dropped 35% because our Quality Score improved. The ROI paid for the entire engagement in 6 weeks.",
    name: "Priya Nair",
    role: "CMO, StyleVault",
    avatar: "PN",
    avatarBg: "from-purple-600 to-pink-500",
  },
  {
    id: "testimonial-3",
    quote: "They didn't just build us a website — they built us a revenue system. The AI upsell feature alone added ₹4L in incremental sales last quarter.",
    name: "Rohan Kapoor",
    role: "CEO, OfficeSupplyHub",
    avatar: "RK",
    avatarBg: "from-orange-500 to-red-500",
  },
];

export default function Results() {
  return (
    <section id="results" className="py-28 px-6 relative bg-[#050a12]/60">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Proof, Not Promises
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Numbers That{" "}
            <span className="text-gradient">Your CFO</span> Will Love.
          </h2>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {results.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.3)" }}
              className="rounded-2xl border border-slate-800 bg-[#0d1520] p-6 text-center"
            >
              <div className={`text-4xl sm:text-5xl font-black mb-2 ${r.color}`}>{r.metric}</div>
              <div className="text-white font-semibold text-sm mb-1">{r.label}</div>
              <div className="text-slate-500 text-xs">{r.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              id={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-800 bg-[#0d1520] p-7"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-slate-300 text-sm leading-relaxed mb-6">"{t.quote}"</blockquote>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
