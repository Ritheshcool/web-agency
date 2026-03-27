"use client";

const logos = [
  "Shopify", "WooCommerce", "Stripe", "OpenAI", "LangChain",
  "FAISS", "Vercel", "Supabase", "Klaviyo", "Meta Ads",
];

export default function TrustBar() {
  return (
    <section className="py-12 border-y border-slate-800/60 bg-[#050a12]/60">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-medium text-slate-600 uppercase tracking-[0.2em] mb-8">
          Technologies We Wield
        </p>
        <div className="relative overflow-hidden">
          <div className="flex gap-12 items-center marquee-track whitespace-nowrap">
            {[...logos, ...logos].map((logo, i) => (
              <span
                key={i}
                className="text-slate-500 font-semibold text-sm tracking-tight hover:text-slate-300 transition-colors duration-200 shrink-0"
              >
                {logo}
              </span>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050a12] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050a12] to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
