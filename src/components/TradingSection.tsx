export default function TradingSection() {
  const strategies = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#B8976A" strokeWidth="1.2">
          <polyline points="4,24 10,16 16,20 22,8 28,12" />
          <circle cx="28" cy="12" r="2" fill="#B8976A" />
        </svg>
      ),
      title: "Discretionary Trading",
      desc: "We take long and short positions in listed instruments, based on our own analysis.",
    },
  ];

  return (
    <section id="trading" className="py-32 px-6 bg-navy/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-gold/60 text-xs tracking-[0.5em] uppercase mb-4">
            What We Do
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-[0.1em] uppercase text-white/90">
            Trading Strategies
          </h2>
          <div className="w-16 h-px bg-gold/30 mx-auto mt-6" />
        </div>

        <div className="grid gap-8 max-w-2xl mx-auto">
          {strategies.map((s) => (
            <div
              key={s.title}
              className="p-8 bg-[#0B1120]/60 border border-white/5 hover:border-gold/20 transition-all duration-500 group"
            >
              <div className="mb-5 opacity-60 group-hover:opacity-100 transition-opacity">
                {s.icon}
              </div>
              <h3 className="text-gold text-sm tracking-widest uppercase mb-3">
                {s.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Performance indicator bar */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
          {[
            { value: "Multi-Asset", label: "Portfolio Scope" },
            { value: "Proprietary", label: "Capital Base" },
            { value: "Cayman Is.", label: "Jurisdiction" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-gold text-lg tracking-wider font-light">
                {stat.value}
              </div>
              <div className="text-white/30 text-xs tracking-widest uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
