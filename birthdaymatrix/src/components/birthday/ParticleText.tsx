import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  inPlace: boolean;
}

type ParticlePhase = "assembling" | "stable" | "exploding" | "hidden";

interface ParticleTextProps {
  text: string;
  phase: ParticlePhase;
  onPhaseComplete?: () => void;
}

export const ParticleText = ({ text, phase, onPhaseComplete }: ParticleTextProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>();
  const phaseStartRef = useRef<number>(0);

  const createParticles = useCallback((canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, text: string) => {
    const particles: Particle[] = [];
    
    // Calculate font size based on text length and canvas size
    const maxWidth = canvas.width * 0.8;
    let fontSize = Math.min(canvas.height * 0.3, 200);
    
    ctx.font = `900 ${fontSize}px Arial Black, sans-serif`;
    let textWidth = ctx.measureText(text).width;
    
    // Reduce font size if text is too wide
    while (textWidth > maxWidth && fontSize > 40) {
      fontSize -= 10;
      ctx.font = `900 ${fontSize}px Arial Black, sans-serif`;
      textWidth = ctx.measureText(text).width;
    }

    // Draw text to temporary canvas to get pixel data
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext("2d")!;
    
    tempCtx.fillStyle = "#ff1493";
    tempCtx.font = `900 ${fontSize}px Arial Black, sans-serif`;
    tempCtx.textAlign = "center";
    tempCtx.textBaseline = "middle";
    tempCtx.fillText(text, canvas.width / 2, canvas.height / 2);

    const imageData = tempCtx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;

    // Sample pixels to create particles
    const gap = 4; // Density of particles
    for (let y = 0; y < canvas.height; y += gap) {
      for (let x = 0; x < canvas.width; x += gap) {
        const index = (y * canvas.width + x) * 4;
        const alpha = pixels[index + 3];
        
        if (alpha > 128) {
          // Random origin from edges or beyond
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.max(canvas.width, canvas.height) * (0.8 + Math.random() * 0.5);
          const originX = canvas.width / 2 + Math.cos(angle) * distance;
          const originY = canvas.height / 2 + Math.sin(angle) * distance;

          particles.push({
            x: originX,
            y: originY,
            targetX: x,
            targetY: y,
            originX: originX,
            originY: originY,
            vx: 0,
            vy: 0,
            size: 2 + Math.random() * 2,
            alpha: 0.8 + Math.random() * 0.2,
            inPlace: false,
          });
        }
      }
    }

    return particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Recreate particles on resize if in assembling/stable phase
      if (phase === "assembling" || phase === "stable") {
        particlesRef.current = createParticles(canvas, ctx, text);
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Create particles when text changes
    particlesRef.current = createParticles(canvas, ctx, text);
    phaseStartRef.current = performance.now();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [text, createParticles, phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (phase === "hidden") {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    phaseStartRef.current = performance.now();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      const elapsed = performance.now() - phaseStartRef.current;
      let allComplete = true;

      for (const particle of particles) {
        if (phase === "assembling") {
          // Ease towards target
          const dx = particle.targetX - particle.x;
          const dy = particle.targetY - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 1) {
            particle.x += dx * 0.08;
            particle.y += dy * 0.08;
            allComplete = false;
          } else {
            particle.x = particle.targetX;
            particle.y = particle.targetY;
            particle.inPlace = true;
          }
        } else if (phase === "exploding") {
          // Explode outward
          if (!particle.vx && !particle.vy) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 5 + Math.random() * 15;
            particle.vx = Math.cos(angle) * speed;
            particle.vy = Math.sin(angle) * speed;
          }

          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.alpha -= 0.02;

          if (particle.alpha > 0) {
            allComplete = false;
          }
        }

        // Draw particle with glow
        if (particle.alpha > 0) {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          
          // Glow effect
          const gradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size * 3
          );
          gradient.addColorStop(0, `hsla(330, 100%, 60%, ${particle.alpha})`);
          gradient.addColorStop(0.5, `hsla(330, 100%, 50%, ${particle.alpha * 0.5})`);
          gradient.addColorStop(1, `hsla(330, 100%, 40%, 0)`);
          
          ctx.fillStyle = gradient;
          ctx.fill();

          // Core
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(330, 100%, 80%, ${particle.alpha})`; 
          ctx.fill();
        }
      }

      // Check for phase completion
      if (phase === "assembling" && allComplete) {
        onPhaseComplete?.();
      } else if (phase === "exploding" && elapsed > 800) {
        onPhaseComplete?.();
      } else if (phase === "stable" && elapsed > 1000) {
        onPhaseComplete?.();
      }

      if (phase === "assembling" || phase === "stable" || phase === "exploding") {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [phase, onPhaseComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 10 }}
    />
  );
};