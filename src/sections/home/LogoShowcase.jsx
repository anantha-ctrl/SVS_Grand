import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { brand } from '../../data/site';
import { useIsTouch } from '../../hooks/useMediaQuery';

// Premium 3D logo medallion: real CSS-3D spin (front logo / back gold crest),
// soft blue glow, gentle float and subtle mouse parallax tilt.
export default function LogoShowcase() {
  const isTouch = useIsTouch();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 60, damping: 16, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const rotateY = useTransform(sx, [-1, 1], [14, -14]);
  const rotateX = useTransform(sy, [-1, 1], [-14, 14]);
  const translateX = useTransform(sx, [-1, 1], [-16, 16]);
  const translateY = useTransform(sy, [-1, 1], [-16, 16]);

  useEffect(() => {
    if (isTouch) return;
    const onMove = (e) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [isTouch, px, py]);

  return (
    <div className="relative flex w-full items-center justify-center [perspective:1200px]">
      {/* ambient blue glow */}
      <div className="pointer-events-none absolute h-[75%] w-[75%] rounded-full bg-blue/25 blur-[90px] animate-pulseGlow" />

      <motion.div
        style={isTouch ? undefined : { rotateX, rotateY, x: translateX, y: translateY, transformStyle: 'preserve-3d' }}
        className="relative mx-auto aspect-square w-[74vw] max-w-[440px] sm:w-[52vw] lg:w-[92%] [transform-style:preserve-3d]"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* rotating decorative rings */}
        <motion.div
          className="absolute inset-0 rounded-full border border-dashed border-gold/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-[7%] rounded-full border border-blue-soft/25"
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        />

        {/* glass disc */}
        <div className="glass-strong absolute inset-[11%] flex items-center justify-center rounded-full shadow-glow [transform-style:preserve-3d]">
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_28%,rgba(25,118,210,0.28),rgba(255,255,255,0.03)_55%,transparent)]" />

          {/* float wrapper */}
          <motion.div
            className="relative h-[76%] w-[76%] [transform-style:preserve-3d]"
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* the spinning 3D coin */}
            <motion.div
              className="relative h-full w-full [transform-style:preserve-3d]"
              animate={{ rotateY: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            >
              {/* front face — real logo */}
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                draggable={false}
                className="absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_0_28px_rgba(25,118,210,0.6)] [backface-visibility:hidden]"
              />
              {/* back face — gold crest */}
              <img
                src="/logo.svg"
                alt=""
                aria-hidden
                draggable={false}
                className="absolute inset-0 h-full w-full select-none object-contain opacity-90 drop-shadow-[0_0_28px_rgba(212,175,55,0.55)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
              />
            </motion.div>
          </motion.div>

          {/* rim highlight */}
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
        </div>

        {/* floating gold accent */}
        <motion.span
          className="absolute right-[9%] top-[13%] h-2.5 w-2.5 rounded-full bg-gold shadow-gold"
          animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  );
}
