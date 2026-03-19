import { useEffect, useRef } from "react";

interface MatrixRainProps {
  opacity?: number;
}

const BIRTHDAY_CHARS = "HAPPYBIRTHDAY";

export const MatrixRain = ({ opacity = 1 }: MatrixRainProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Each column has its own drop position
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    // Speed variation for each column
    const speeds: number[] = [];
    for (let i = 0; i < columns; i++) {
      speeds[i] = 0.5 + Math.random() * 1.5;
    }

    const draw = () => {
      // Semi-transparent black for trail effect
      ctx.fillStyle = `rgba(0, 0, 0, 0.05)`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `bold ${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Get a character from HAPPYBIRTHDAY
        const charIndex = Math.floor(Math.random() * BIRTHDAY_CHARS.length);
        const char = BIRTHDAY_CHARS[charIndex];

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Bright neon pink color
        const brightness = 0.7 + Math.random() * 0.3;
        ctx.fillStyle = `hsla(330, 100%, ${60 + brightness * 20}%, ${opacity})`;
        
        // Add glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = `hsla(330, 100%, 60%, ${opacity * 0.8})`;
        
        ctx.fillText(char, x, y);

        // Reset shadow for next iteration
        ctx.shadowBlur = 0;

        // Move drop down
        drops[i] += speeds[i];

        // Reset drop to top with random delay
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = Math.random() * -20;
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [opacity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};