import { useEffect, useRef, useState } from 'react';
import { useIsTouch } from '../../hooks/useMediaQuery';

// Custom luxury cursor — blue glow dot + trailing ring. Desktop only.
export default function Cursor() {
  const isTouch = useIsTouch();
  const dot = useRef(null);
  const ring = useRef(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (isTouch) return;

    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };
    let raf;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
    };

    const onOver = (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"], input, textarea, [role="button"]')) {
        setHover(true);
      }
    };
    const onOut = () => setHover(false);

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.15;
      ringPos.y += (pos.y - ringPos.y) * 0.15;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerout', onOut, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerout', onOut);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        ref={dot}
        className="absolute -ml-1 -mt-1 h-2 w-2 rounded-full bg-gold"
        style={{ boxShadow: '0 0 12px 2px rgba(212,175,55,0.8)' }}
      />
      <div
        ref={ring}
        className={`absolute rounded-full border transition-[width,height,margin,border-color,background-color] duration-300 ease-luxe ${
          hover
            ? '-ml-7 -mt-7 h-14 w-14 border-gold bg-gold/10'
            : '-ml-4 -mt-4 h-8 w-8 border-blue-soft/70'
        }`}
        style={{ boxShadow: '0 0 24px rgba(25,118,210,0.35)' }}
      />
    </div>
  );
}
