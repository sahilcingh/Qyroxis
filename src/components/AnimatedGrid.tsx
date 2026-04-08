import { useEffect, useRef } from "react";

const AnimatedGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const getColors = () => {
      const isDark = document.documentElement.classList.contains("dark");
      return {
        grid: isDark ? "rgba(100, 130, 220, 0.04)" : "rgba(80, 100, 180, 0.06)",
        node: isDark ? "rgba(110, 140, 230," : "rgba(80, 100, 200,",
        connection: isDark ? "rgba(110, 140, 230," : "rgba(80, 100, 200,",
      };
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      time += 0.002;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const colors = getColors();

      const cols = 24;
      const rows = 16;
      const cellW = canvas.width / cols;
      const cellH = canvas.height / rows;

      ctx.strokeStyle = colors.grid;
      ctx.lineWidth = 0.5;

      for (let i = 0; i <= cols; i++) {
        const x = i * cellW;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j <= rows; j++) {
        const y = j * cellH;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * cellW;
          const y = j * cellH;
          const pulse = Math.sin(time * 2 + i * 0.5 + j * 0.3) * 0.5 + 0.5;
          const alpha = 0.02 + pulse * 0.04;
          const radius = 1 + pulse * 1;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `${colors.node}${alpha})`;
          ctx.fill();
        }
      }

      ctx.lineWidth = 0.3;
      for (let k = 0; k < 8; k++) {
        const i1 = Math.floor((Math.sin(time + k * 1.7) * 0.5 + 0.5) * cols);
        const j1 = Math.floor((Math.cos(time + k * 2.3) * 0.5 + 0.5) * rows);
        const i2 = Math.floor((Math.sin(time + k * 1.7 + 1) * 0.5 + 0.5) * cols);
        const j2 = Math.floor((Math.cos(time + k * 2.3 + 1) * 0.5 + 0.5) * rows);

        const alpha = Math.sin(time + k) * 0.03 + 0.04;
        ctx.strokeStyle = `${colors.connection}${alpha})`;
        ctx.beginPath();
        ctx.moveTo(i1 * cellW, j1 * cellH);
        ctx.lineTo(i2 * cellW, j2 * cellH);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.6 }}
    />
  );
};

export default AnimatedGrid;
