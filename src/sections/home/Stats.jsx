import { RevealGroup, RevealItem } from '../../components/ui/Reveal';
import Counter from '../../components/ui/Counter';
import { stats } from '../../data/site';

export default function Stats() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container-luxe">
        <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <RevealItem
              key={s.label}
              className="group relative bg-navy/20 p-8 text-center transition-colors duration-500 hover:bg-blue/10"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-x-0 top-0 h-px bg-gold-line" />
              </div>
              <p className="font-serif text-4xl text-gradient-gold sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-xs uppercase tracking-wide2 text-mist/70">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
