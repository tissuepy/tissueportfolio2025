import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const HEIGHT = 100;

// Stacked blur layers, each reaching a little less far up, so the blur builds toward the edge
const LAYERS = [
  { blur: 0.4, from: 0, to: 45 },
  { blur: 0.9, from: 25, to: 70 },
  { blur: 1.8, from: 50, to: 95 },
];

// Soft white cloud along the bottom of the screen. It fades away at the end of the page
// so the last bit of content can always be read.
export default function BottomFog() {
  const ref = useRef(null);

  useEffect(() => {
    const update = () => {
      const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      if (ref.current) ref.current.style.opacity = Math.max(0, Math.min(1, left / HEIGHT));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, []);

  return createPortal(
    <div ref={ref} aria-hidden="true" style={{ position: 'fixed', left: 0, right: 0, bottom: 0, height: HEIGHT, zIndex: 190, pointerEvents: 'none' }}>
      {LAYERS.map(({ blur, from, to }) => {
        const mask = `linear-gradient(to bottom, transparent ${from}%, #000 ${to}%)`;
        return <div key={blur} style={{ position: 'absolute', inset: 0, backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`, maskImage: mask, WebkitMaskImage: mask }} />;
      })}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(251,251,250,0) 0%, rgba(251,251,250,0.08) 55%, rgba(251,251,250,0.25) 100%)' }} />
    </div>,
    document.body
  );
}
