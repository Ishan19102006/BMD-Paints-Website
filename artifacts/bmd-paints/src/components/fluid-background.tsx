import { useEffect, useRef } from "react";

interface Blob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  hue: number;
  saturation: number;
  lightness: number;
}

const PAINT_COLORS = [
  { h: 0,   s: 92, l: 42 },  // deep red
  { h: 5,   s: 80, l: 35 },  // crimson
  { h: 15,  s: 85, l: 40 },  // orange-red
  { h: 220, s: 65, l: 38 },  // steel blue
  { h: 210, s: 70, l: 30 },  // deep blue
  { h: 135, s: 55, l: 32 },  // forest green
  { h: 38,  s: 88, l: 45 },  // golden amber
  { h: 270, s: 45, l: 35 },  // deep violet
];

export function FluidBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blobsRef = useRef<Blob[]>([]);
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * Math.min(window.devicePixelRatio, 1.5);
      canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio, 1.5);
    };
    resize();

    const COUNT = 8;
    blobsRef.current = Array.from({ length: COUNT }, (_, i) => {
      const c = PAINT_COLORS[i % PAINT_COLORS.length];
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: canvas.width * (0.18 + Math.random() * 0.14),
        color: `hsl(${c.h}, ${c.s}%, ${c.l}%)`,
        hue: c.h,
        saturation: c.s,
        lightness: c.l,
      };
    });

    const draw = () => {
      timeRef.current += 0.004;
      const t = timeRef.current;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = "#0A0B14";
      ctx.fillRect(0, 0, w, h);

      const blobs = blobsRef.current;

      blobs.forEach((b, i) => {
        b.x += b.vx + Math.sin(t + i * 1.3) * 0.35;
        b.y += b.vy + Math.cos(t + i * 0.9) * 0.35;

        if (b.x < -b.radius) b.x = w + b.radius;
        if (b.x > w + b.radius) b.x = -b.radius;
        if (b.y < -b.radius) b.y = h + b.radius;
        if (b.y > h + b.radius) b.y = -b.radius;

        const pulseFactor = 1 + Math.sin(t * 1.5 + i * 0.8) * 0.08;
        const r = b.radius * pulseFactor;

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
        grad.addColorStop(0, `hsla(${b.hue}, ${b.saturation}%, ${b.lightness + 12}%, 0.55)`);
        grad.addColorStop(0.5, `hsla(${b.hue}, ${b.saturation}%, ${b.lightness}%, 0.28)`);
        grad.addColorStop(1, `hsla(${b.hue}, ${b.saturation}%, ${b.lightness - 10}%, 0)`);

        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      });

      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      const overlay = ctx.createLinearGradient(0, 0, w, h);
      overlay.addColorStop(0, "rgba(10,11,20,0.25)");
      overlay.addColorStop(0.5, "rgba(20,10,10,0.15)");
      overlay.addColorStop(1, "rgba(10,11,20,0.25)");
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ display: "block" }}
    />
  );
}
