"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: "portfolio-parking",
    category: "Computer Vision · AI · Real-Time Systems",
    title: "AI-Powered Parking Enforcement System",
    description:
      "Built a real-time parking violation detection platform using YOLOv8 and multi-camera feeds. The system identifies illegal parking events across city blocks, logs violations with evidence, and dispatches enforcement alerts — all without human oversight.",
    tech: ["YOLOv8", "OpenCV", "FastAPI", "WebSocket", "PostgreSQL", "React"],
    metrics: [
      { label: "Camera Feeds", value: "12+" },
      { label: "Detection Accuracy", value: "94%" },
      { label: "Alert Latency", value: "< 2s" },
    ],
    gradient: "from-blue-600 via-blue-500 to-cyan-500",
    shadowColor: "rgba(59,130,246,0.2)",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
  },
  {
    id: "portfolio-gps",
    category: "Mobile · Real-Time · Cloud",
    title: "Real-Time GPS Family Tracking App",
    description:
      "Engineered a live location-sharing platform for families with geofencing alerts, battery-aware tracking, and an emergency SOS feature. Handles thousands of concurrent location updates with sub-second latency using WebSocket event streaming.",
    tech: ["React Native", "Node.js", "WebSockets", "Redis", "GCP", "Mapbox"],
    metrics: [
      { label: "Location Refresh", value: "< 1s" },
      { label: "Concurrent Users", value: "10K+" },
      { label: "Battery Impact", value: "< 3%" },
    ],
    gradient: "from-purple-600 via-purple-500 to-pink-500",
    shadowColor: "rgba(139,92,246,0.2)",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-purple-500/30" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Technical Portfolio
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Complex Problems,
            <br />
            <span className="text-gradient">Engineered Solutions.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg">
            We don't just build websites. These are production systems at scale. Your e-commerce platform gets the same rigor.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.id}
              id={proj.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: `0 28px 80px ${proj.shadowColor}` }}
              className="group relative rounded-2xl border border-slate-800 bg-[#0d1520] overflow-hidden transition-colors duration-300 hover:border-slate-700"
            >
              <div className={`h-2 bg-gradient-to-r ${proj.gradient}`} />

              <div className="p-8">
                <p className="text-xs text-slate-500 font-medium tracking-wide mb-5">{proj.category}</p>

                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${proj.gradient} p-0.5 shrink-0`}>
                    <div className="w-full h-full rounded-[10px] bg-[#0d1520] flex items-center justify-center text-white">
                      {proj.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white leading-snug pt-1">{proj.title}</h3>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-6">{proj.description}</p>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {proj.metrics.map((m) => (
                    <div key={m.label} className="bg-slate-900/60 rounded-xl p-3 text-center">
                      <div className={`text-xl font-bold bg-gradient-to-r ${proj.gradient} bg-clip-text text-transparent`}>
                        {m.value}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/60 text-slate-400 text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <motion.div
                className="absolute top-6 right-6"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${proj.gradient} flex items-center justify-center text-white text-sm`}>
                  →
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p className="text-slate-500 text-sm">
            Every system above feeds into our e-commerce toolkit.{" "}
            <a href="#contact" className="text-blue-400 hover:text-blue-300 transition-colors">
              Get a system built for your business →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
