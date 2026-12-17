export default function AboutSection() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-gold/60 text-xs tracking-[0.5em] uppercase mb-4">
            Who We Are
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-[0.1em] uppercase text-white/90">
            About the Firm
          </h2>
          <div className="w-16 h-px bg-gold/30 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-white/50 leading-relaxed text-lg font-light">
              Abandoned Capital L.L.C is a proprietary principal trading company
              registered in the Cayman Islands. We trade listed securities,
              listed options and listed commodity instruments solely for our
              own account.
            </p>
            <p className="text-white/40 leading-relaxed mt-6">
              We maintain a disciplined approach to capital allocation, risk
              management and portfolio construction.
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                title: "Proprietary Capital",
                desc: "We trade solely for our own account. We have no outside investors and do not manage client money.",
              },
              {
                title: "Global Markets",
                desc: "We trade equities, ETFs, listed options and listed commodity instruments on major global exchanges.",
              },
              {
                title: "Risk Discipline",
                desc: "Rigorous risk management frameworks govern every aspect of our trading operations and capital deployment.",
              },
            ].map((item) => (
              <div key={item.title} className="border-l border-gold/20 pl-6">
                <h3 className="text-gold text-sm tracking-widest uppercase mb-2">
                  {item.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
