"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

const words = [
  "E-Commerce Websites",
  "AI Support Systems",
  "Revenue Machines",
  "Conversion Engines",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden hero-glow grid-bg"
    >
      {/* Background orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-600/10 blur-[120px] pointer-events-none"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <motion.div
        className="flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-medium tracking-wider uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          Now Accepting Q2 2024 Clients
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={itemVariants}
          className="max-w-5xl text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
        >
          We Build{" "}
          <span className="text-gradient">High-Converting</span>{" "}
          <br />
          <span className="relative">
            <span className="text-white">{displayed}</span>
            <span className="cursor-blink text-blue-400 ml-0.5">|</span>
          </span>
          <br />
          <span className="text-gradient-white">Integrated With Custom AI.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl text-lg sm:text-xl text-slate-400 leading-relaxed mb-10"
        >
          Turn traffic into revenue with{" "}
          <strong className="text-slate-200 font-medium">lightning-fast storefronts</strong>{" "}
          and{" "}
          <strong className="text-slate-200 font-medium">24/7 automated customer service</strong>{" "}
          that never sleeps, never misses a sale.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mb-16">
          <motion.a
            href="#contact"
            id="hero-cta-primary"
            className="btn-primary px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold text-lg"
            whileHover={{ scale: 1.05, backgroundImage: "linear-gradient(to right, #3b82f6, #06b6d4)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            Book a Free AI Audit →
          </motion.a>
          <motion.a
            href="#demo"
            id="hero-cta-demo"
            className="px-8 py-4 rounded-xl border border-slate-700 text-slate-300 font-medium text-lg bg-white/[0.02]"
            whileHover={{ borderColor: "rgba(59,130,246,0.5)", color: "#fff", backgroundColor: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            See Live AI Demo
          </motion.a>
        </motion.div>

        {/* Stats bar */}
        <motion.div variants={itemVariants}>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 px-8 py-5 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm">
            {[
              { value: "3.2×", label: "Avg. Revenue Lift" },
              { value: "< 1.2s", label: "Page Load Time" },
              { value: "24 / 7", label: "AI Support Coverage" },
              { value: "98%", label: "CSAT Score" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-0.5 whitespace-nowrap">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-slate-600 to-transparent" />
      </motion.div>
    </section>
  );
}
