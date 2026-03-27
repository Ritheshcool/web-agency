"use client";

import { motion, Variants } from "framer-motion";

const services = [
  {
    id: "service-ai-support",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    badge: "Most Popular",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    accentColor: "from-blue-500 to-cyan-500",
    shadowColor: "rgba(59,130,246,0.15)",
    title: "24/7 Catalog-Trained AI Support",
    tagline: "Replace your FAQ page with a revenue agent.",
    description:
      "Your customers ask questions at 2am. Bad FAQs cost you sales. We deploy a FAISS-powered AI trained on your exact product catalog — it answers sizing, shipping, returns, and upsells, while you sleep.",
    outcomes: [
      "Zero support tickets for common queries",
      "Automatic upsell recommendations at purchase intent",
      "Multilingual support without hiring staff",
    ],
    replaces: "Static FAQ Pages",
  },
  {
    id: "service-lead-capture",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    badge: "High ROI",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    accentColor: "from-purple-500 to-pink-500",
    shadowColor: "rgba(139,92,246,0.15)",
    title: "Automated Lead Capture Engine",
    tagline: "Your contact form is leaking money.",
    description:
      "Static forms have a 2% completion rate. Our conversational AI qualifies, captures, and nurtures leads in real-time — asking the right questions, booking discovery calls, and feeding your CRM automatically.",
    outcomes: [
      "4.7× more qualified leads vs. static forms",
      "Automatic CRM enrichment and tagging",
      "Same-day follow-up without human action",
    ],
    replaces: "Static Contact Forms",
  },
  {
    id: "service-storefront",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    badge: "Performance",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    accentColor: "from-cyan-500 to-teal-500",
    shadowColor: "rgba(6,182,212,0.15)",
    title: "High-Speed Conversion Storefronts",
    tagline: "Every second of load time costs 7% in conversions.",
    description:
      "We engineer storefronts around Core Web Vitals and buyer psychology — not just aesthetics. Sub-1.2s load times, mobile-first architecture, and conversion-optimized layouts that guide visitors from landing to checkout.",
    outcomes: [
      "< 1.2s LCP across all devices",
      "Conversion-optimized product and checkout flows",
      "Google Shopping & SEO ready out of the box",
    ],
    replaces: "Slow Template Sites",
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Services() {
  return (
    <section id="services" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-blue-500/30" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            What We Build
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Features Sound Like Tech.
            <br />
            <span className="text-gradient">Benefits Sound Like Revenue.</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-lg">
            Every service we offer is directly mapped to a business outcome. Here's what you actually get.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              id={svc.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -6, boxShadow: `0 24px 60px ${svc.shadowColor}` }}
              className="relative rounded-2xl border border-slate-800 bg-[#0d1520] p-8 transition-colors duration-300 hover:border-slate-700"
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-8 right-8 h-px bg-gradient-to-r ${svc.accentColor} opacity-60`} />

              {/* Badge */}
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${svc.badgeColor} mb-6`}>
                {svc.badge}
              </span>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.accentColor} p-0.5 mb-6`}>
                <div className="w-full h-full rounded-[10px] bg-[#0d1520] flex items-center justify-center text-white">
                  {svc.icon}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{svc.title}</h3>
              <p className={`text-sm font-medium bg-gradient-to-r ${svc.accentColor} bg-clip-text text-transparent mb-4`}>
                {svc.tagline}
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{svc.description}</p>

              <ul className="space-y-2.5 mb-6">
                {svc.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <svg className="w-4 h-4 text-green-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {o}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-800">
                <span className="text-xs text-slate-600">Replaces → </span>
                <span className="text-xs text-slate-500 line-through">{svc.replaces}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
