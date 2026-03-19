import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
};

type ParticleImageProps = {
  src: string;
  width?: number;
  gap?: number;
  visible?: boolean;
};

export const ParticleImage = ({
  src,
  width = 380,
  gap = 4,
  visible = true,
}: ParticleImageProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!visible) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const img = new Image();
    img.src = src;

    img.onload = () => {
      const scale = width / img.width;
      const drawWidth = width;
      const drawHeight = img.height * scale;

      const offCanvas = document.createElement("canvas");
      offCanvas.width = drawWidth;
      offCanvas.height = drawHeight;

      const offCtx = offCanvas.getContext("2d");
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, drawWidth, drawHeight);

      const imageData = offCtx.getImageData(0, 0, drawWidth, drawHeight).data;

      const offsetX = (canvas.width - drawWidth) / 2;
      const offsetY = (canvas.height - drawHeight) / 2;

      particles = [];

      for (let y = 0; y < drawHeight; y += gap) {
        for (let x = 0; x < drawWidth; x += gap) {
          const index = (y * drawWidth + x) * 4;

          const r = imageData[index];
          const g = imageData[index + 1];
          const b = imageData[index + 2];
          const a = imageData[index + 3];

          if (a > 120) {
            particles.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              tx: x + offsetX,
              ty: y + offsetY,
              vx: 0,
              vy: 0,
              size: Math.max(2, gap * 0.9),
              color: `rgba(${r}, ${g}, ${b}, ${a / 255})`,
            });
          }
        }
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
          const dx = p.tx - p.x;
          const dy = p.ty - p.y;

          p.vx += dx * 0.015;
          p.vy += dy * 0.015;

          p.vx *= 0.88;
          p.vy *= 0.88;

          p.x += p.vx;
          p.y += p.vy;

          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        });

        animationRef.current = requestAnimationFrame(animate);
      };

      animate();
    };

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [src, width, gap, visible]);

  if (!visible) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-20 pointer-events-none"
    />
  );
};