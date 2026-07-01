import { Suspense, lazy } from 'react';
import { useIsTouch } from '../../hooks/useMediaQuery';

// 3D particle field is heavy → lazy load, and skip on touch/low-power devices.
const ParticleField = lazy(() => import('../three/ParticleField'));

export default function AmbientBackground() {
  const isTouch = useIsTouch();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-ink" />
      <div className="absolute inset-0 bg-radial-fade" />

      {/* gradient blobs */}
      <div className="absolute -left-40 top-10 h-[45vmax] w-[45vmax] rounded-full bg-blue/10 blur-[130px] animate-float" />
      <div
        className="absolute -right-40 top-1/3 h-[40vmax] w-[40vmax] rounded-full bg-gold/[0.06] blur-[130px] animate-float"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[38vmax] w-[38vmax] rounded-full bg-blue/[0.08] blur-[140px] animate-float"
        style={{ animationDelay: '4s' }}
      />

      {/* soft light ray */}
      <div className="absolute left-1/2 top-0 h-full w-[60vw] -translate-x-1/2 bg-gradient-to-b from-blue/[0.05] via-transparent to-transparent" />

      {/* fine grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* 3D particles (desktop only) */}
      {!isTouch && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-70">
            <ParticleField />
          </div>
        </Suspense>
      )}
    </div>
  );
}
