"use client";

import { useState } from "react";

const bottlenecks = [
  "High cart abandonment rate",
  "Slow site speed hurting SEO",
  "Too many manual support queries",
  "Low conversion rate on traffic",
  "No automated lead follow-up",
  "Poor mobile experience",
  "Other",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    website: "",
    bottleneck: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-blue-500/30" />
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-blue-600/8 blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Let's Talk Revenue
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Get Your Free{" "}
            <span className="text-gradient">AI Audit.</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-lg leading-relaxed">
            We'll analyze your current website and customer support bottlenecks, then show you exactly where you're leaving money on the table — for free, no strings attached.
          </p>
        </div>

        {/* What you get callout */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {[
            { icon: "🔍", title: "Site Speed Audit", desc: "Real Core Web Vitals report" },
            { icon: "🤖", title: "AI Gap Analysis", desc: "Where automation saves you most" },
            { icon: "📈", title: "Revenue Blueprint", desc: "3 quick wins for your business" },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 p-4 rounded-xl border border-slate-800 bg-slate-900/30"
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="text-white text-sm font-semibold">{item.title}</div>
                <div className="text-slate-500 text-xs mt-0.5">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-slate-800 bg-[#0d1520] p-8 sm:p-10 gradient-border">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">You're on the list.</h3>
              <p className="text-slate-400 mb-6">
                We'll send your free AI audit within 24 hours. Check your inbox — or spam, just in case.
              </p>
              <p className="text-slate-500 text-sm">
                While you wait —{" "}
                <a href="#demo" className="text-blue-400 hover:text-blue-300 transition-colors">
                  try our live AI demo
                </a>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} id="contact-form" className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Arjun Mehta"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white placeholder-slate-600 text-sm transition-all duration-200"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="arjun@yourstore.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white placeholder-slate-600 text-sm transition-all duration-200"
                  />
                </div>
              </div>

              {/* Website */}
              <div>
                <label htmlFor="website" className="block text-sm font-medium text-slate-300 mb-2">
                  Current Website URL *
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  required
                  value={form.website}
                  onChange={handleChange}
                  placeholder="https://yourstore.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white placeholder-slate-600 text-sm transition-all duration-200"
                />
              </div>

              {/* Bottleneck */}
              <div>
                <label htmlFor="bottleneck" className="block text-sm font-medium text-slate-300 mb-2">
                  Biggest Current Bottleneck *
                </label>
                <select
                  id="bottleneck"
                  name="bottleneck"
                  required
                  value={form.bottleneck}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white text-sm transition-all duration-200 appearance-none cursor-pointer"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", backgroundSize: "1.2em" }}
                >
                  <option value="" disabled className="bg-slate-900">Select the biggest blocker...</option>
                  {bottlenecks.map((b) => (
                    <option key={b} value={b} className="bg-slate-900">{b}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Tell us more (optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Monthly revenue, traffic, current tech stack, or anything else relevant..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white placeholder-slate-600 text-sm resize-none transition-all duration-200"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                id="contact-submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/30 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  "Get My Free AI Audit →"
                )}
              </button>

              <p className="text-center text-slate-600 text-xs pt-1">
                100% free. No credit card. No annoying sales calls — just a detailed audit delivered to your inbox.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
