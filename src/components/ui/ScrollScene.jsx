import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useIsTouch } from '../../hooks/useMediaQuery';

// Scroll-linked 3D "cinematic" motion: as the element travels through the
// viewport it rotates in depth, parallax-shifts and settles — then eases
// back out. Pairs with an inner TiltCard for mouse interaction.
export default function ScrollScene({ children, className = '', intensity = 12, fade = true, ...rest }) {
  const isTouch = useIsTouch();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });
  const rotateX = useTransform(smooth, [0, 0.5, 1], [intensity, 0, -intensity * 0.7]);
  const y = useTransform(smooth, [0, 1], ['6%', '-6%']);
  const scale = useTransform(smooth, [0, 0.5, 1], [0.92, 1, 0.98]);
  const opacityMv = useTransform(smooth, [0, 0.2, 0.85, 1], [0.55, 1, 1, 0.85]);

  if (isTouch) return <div className={className} {...rest}>{children}</div>;

  const style = { rotateX, y, scale, transformStyle: 'preserve-3d' };
  if (fade) style.opacity = opacityMv;

  return (
    <div ref={ref} style={{ perspective: 1300 }} className={className} {...rest}>
      <motion.div style={style}>{children}</motion.div>
    </div>
  );
}
