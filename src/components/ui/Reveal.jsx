import { motion } from 'framer-motion';

const variants = {
  up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -40 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

// Scroll-triggered reveal wrapper. `as` lets it render any element.
export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.8,
  once = true,
  amount = 0.25,
  className = '',
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      variants={variants[variant]}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

// Staggered container for lists.
export function RevealGroup({ children, className = '', stagger = 0.12, once = true }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2 }}
      variants={{ show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

// 3D depth reveal — content rotates up from a tilted plane as it scrolls in.
export function Reveal3D({ children, className = '', delay = 0, amount = 0.3, once = true }) {
  return (
    <div style={{ perspective: 1400 }} className={className}>
      <motion.div
        style={{ transformStyle: 'preserve-3d', transformOrigin: 'center bottom' }}
        initial={{ opacity: 0, rotateX: 22, y: 80, scale: 0.96 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
        viewport={{ once, amount }}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function RevealItem({ children, variant = 'up', className = '', duration = 0.7 }) {
  const MotionTag = motion.div;
  return (
    <MotionTag
      className={className}
      variants={variants[variant]}
      transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
