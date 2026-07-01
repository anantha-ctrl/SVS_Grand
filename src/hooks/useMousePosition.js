import { useEffect, useRef, useState } from 'react';

// Normalised (-1 → 1) pointer position, memoised via ref for 3D use.
export function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      ref.current = { x, y };
      setPos({ x, y });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return { pos, ref };
}
