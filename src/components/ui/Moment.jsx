import { motion } from 'framer-motion';

// Large editorial "moment" headline that slides + fades up on scroll.
// Renders each line in its own clip mask for a refined reveal.
export default function Moment({
  lines,
  italic = false,
  as = 'h2',
  align = 'left',
  className = '',
  once = true,
  delay = 0,
}) {
  const arr = Array.isArray(lines) ? lines : [lines];
  const Tag = motion[as] || motion.h2;

  return (
    <Tag
      className={`font-serif leading-[0.98] ${italic ? 'italic' : ''} ${
        align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left'
      } ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.4 }}
    >
      {arr.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              show: { y: '0%', opacity: 1 },
            }}
            transition={{ duration: 1, delay: delay + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
