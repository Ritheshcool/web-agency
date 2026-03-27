"use client";

export default function AIDemo() {
  return (
    <section id="demo" className="py-28 px-6 relative bg-[#050a12]/70">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-purple-600/8 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Live Proof
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Test Our AI
            <br />
            <span className="text-gradient">E-Commerce Assistant.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed">
            This is a live, production-grade FAISS chatbot trained on a real tech & gadget catalog.
            Ask it anything — shipping, specs, recommendations, returns. This is what your customers will experience.
          </p>
        </div>

        {/* Demo prompts */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {[
            "What's the best wireless mouse under ₹2000?",
            "Do you have mechanical keyboards?",
            "What's your return policy?",
            "Compare your top webcams",
          ].map((prompt) => (
            <button
              key={prompt}
              className="px-4 py-2 rounded-full border border-slate-700 bg-slate-800/40 text-slate-400 text-xs hover:border-purple-500/50 hover:text-purple-300 hover:bg-purple-500/10 transition-all duration-200"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* iFrame container */}
        <div
          id="ai-demo-container"
          className="relative rounded-2xl overflow-hidden border border-slate-700/60 gradient-border"
          style={{ minHeight: 620 }}
        >
          {/* Top bar */}
          <div className="flex items-center gap-3 px-5 py-3.5 bg-[#0d1520] border-b border-slate-800">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-4 py-1 rounded-md bg-slate-800/60 text-slate-500 text-xs flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                ai-assistant.ctrl-space.in
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-green-400 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live
              </span>
            </div>
          </div>

          {/* The iframe embedding area */}
          <div className="relative bg-[#080d14]" style={{ height: 560 }}>
            <iframe
              id="streamlit-iframe"
              src="about:blank"
              className="w-full h-full"
              title="Ctrl Space AI E-Commerce Assistant — Powered by FAISS"
              allow="microphone"
              style={{ border: "none" }}
            />

            {/* Placeholder overlay (shown when no Streamlit URL is set) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#080d14]">
              <div className="floating mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 p-0.5">
                  <div className="w-full h-full rounded-[14px] bg-[#080d14] flex items-center justify-center">
                    <svg className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                    </svg>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                FAISS-Powered Catalog AI
              </h3>
              <p className="text-slate-500 text-sm mb-6 text-center max-w-sm px-4">
                Embed your live Streamlit app URL below. This container is iframe-ready and fully responsive.
              </p>
              <div className="flex items-center gap-3 px-6 py-3 rounded-xl border border-slate-700/60 bg-slate-800/30 text-slate-500 text-xs">
                <code className="text-blue-400">src=""</code>
                <span>→ Paste your Streamlit URL to activate</span>
              </div>
              <div className="mt-8 flex items-center gap-6 text-xs text-slate-600">
                {["FAISS Vector Store", "OpenAI GPT-4", "Real-time Streaming"].map((tag) => (
                  <span key={tag} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-slate-600" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <p className="text-center text-slate-600 text-xs mt-4">
          ⚡ This exact architecture is deployed for your customers. Catalog-trained, brand-voiced, conversion-focused.
        </p>
      </div>
    </section>
  );
}
