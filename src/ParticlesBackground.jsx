import { useEffect, useRef } from 'react';

const DOT_R = 0.9;
const SPACING = 16; // px between dot centers

function dotAlpha(x, y, cx, cy, innerR, outerR) {
  const dist = Math.hypot(x - cx, y - cy);
  if (dist <= innerR) return 0;
  if (dist >= outerR) return 1;
  return (dist - innerR) / (outerR - innerR);
}

export function ParticlesBackground({ dotColor = '150,150,150' }) {
  const cv = useRef(null);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const rect = c.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2;
    const shortSide = Math.min(W, H);
    const innerR = shortSide * 0.18;
    const outerR = shortSide * 0.85;
    const sp = SPACING;
    const rowH = sp * Math.sqrt(3) / 2;

    let row = 0;
    for (let y = rowH / 2; y < H; y += rowH, row++) {
      const offset = (row % 2) * (sp / 2);
      for (let x = sp / 2 + offset; x < W; x += sp) {
        const a = dotAlpha(x, y, cx, cy, innerR, outerR);
        if (a <= 0) continue;
        ctx.fillStyle = `rgba(${dotColor},${(a * 0.6).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, DOT_R, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, []);

  return (
    <canvas
      ref={cv}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    />
  );
}
