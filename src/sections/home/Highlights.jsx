import { RevealGroup, RevealItem } from '../../components/ui/Reveal';
import Icon from '../../components/ui/Icon';
import { highlights } from '../../data/site';

// Minimal, elegant icon strip — not busy cards.
export default function Highlights() {
  return (
    <section className="relative border-y border-white/10 py-16 sm:py-20">
      <div className="container-luxe">
        <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-6" stagger={0.08}>
          {highlights.map((h) => (
            <RevealItem key={h.label} variant="up" className="flex flex-col items-center text-center">
              <span className="text-3xl text-gold/90">
                <Icon name={h.icon} />
              </span>
              <span className="mt-4 text-[11px] uppercase tracking-wide2 text-mist/75">{h.label}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
