import { useEffect, useRef } from "react";

const DEFAULT_COLORS = ["#ff3d81", "#7a5cff", "#00c2ff", "#ffb347"];
const TAU = Math.PI * 2;

function colorWithAlpha(color, alpha) {
  const raw = typeof color === "string" ? color.trim().replace(/^#/, "") : "";
  const hex = raw.length === 3 ? raw.replace(/(.)/g, "$1$1") : raw;
  if (!/^[\da-f]{6}$/i.test(hex)) return `rgba(255,255,255,${alpha})`;
  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);
  return `rgba(${red},${green},${blue},${alpha})`;
}

export default function SongBackground({ colors = DEFAULT_COLORS, bpm = 96 }) {
  const canvasRef = useRef(null);
  const palette = Array.isArray(colors) && colors.length ? colors : DEFAULT_COLORS;
  const paletteKey = JSON.stringify(palette);
  const parsedBpm = Number(bpm);
  const tempo = Number.isFinite(parsedBpm) && parsedBpm > 0 ? parsedBpm : 96;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const palette = JSON.parse(paletteKey);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.6 + Math.random() * 1.4,
      speed: 0.00002 + Math.random() * 0.00008,
      phase: Math.random() * TAU,
    }));
    const blobs = palette.map((color, index) => ({
      color,
      angle: (index / palette.length) * TAU,
      speed: 0.00018 + Math.random() * 0.00022,
      radius: 0.45 + Math.random() * 0.2,
    }));

    let width = 0;
    let height = 0;
    let animationFrame = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (reducedMotion) draw(4000);
    };

    const draw = (time) => {
      if (reducedMotion) time = 4000;
      const size = Math.max(width, height);
      context.globalCompositeOperation = "source-over";
      context.fillStyle = "#07060d";
      context.fillRect(0, 0, width, height);

      context.globalCompositeOperation = "lighter";
      blobs.forEach((blob) => {
        const x = width * (0.5 + 0.38 * Math.cos(time * blob.speed * 3 + blob.angle));
        const y = height * (0.5 + 0.34 * Math.sin(time * blob.speed * 4 + blob.angle * 1.7));
        const radius = size * blob.radius;
        const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, colorWithAlpha(blob.color, 0.56));
        gradient.addColorStop(1, colorWithAlpha(blob.color, 0));
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      });

      context.globalCompositeOperation = "source-over";
      const beat = (time / 1000) * (tempo / 60);
      const centerX = width / 2;
      const centerY = height / 2;
      for (let ring = 0; ring < 4; ring += 1) {
        const progress = (beat * 0.5 + ring * 0.25) % 1;
        context.beginPath();
        context.arc(centerX, centerY, progress * size * 0.68, 0, TAU);
        context.strokeStyle = colorWithAlpha(palette[ring % palette.length], (1 - progress) * 0.48);
        context.lineWidth = 0.7 + (1 - progress) * 1.2;
        context.stroke();
      }

      const thump = Math.pow(1 - (beat % 1), 4);
      const pulse = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, size * (0.2 + thump * 0.1));
      pulse.addColorStop(0, `rgba(255,255,255,${0.12 + thump * 0.2})`);
      pulse.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = pulse;
      context.fillRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.y -= particle.speed * 16;
        if (particle.y < -0.02) {
          particle.y = 1.02;
          particle.x = Math.random();
        }
        const twinkle = 0.18 + (0.5 + 0.5 * Math.sin(time * 0.002 + particle.phase)) * 0.58;
        context.beginPath();
        context.arc(
          particle.x * width + Math.sin(time * 0.0004 + particle.phase) * 7,
          particle.y * height,
          particle.size,
          0,
          TAU,
        );
        context.fillStyle = `rgba(255,255,255,${twinkle})`;
        context.fill();
      });

      if (!reducedMotion) animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    if (!reducedMotion) animationFrame = window.requestAnimationFrame(draw);

    return () => {
      resizeObserver.disconnect();
      window.cancelAnimationFrame(animationFrame);
    };
  }, [paletteKey, tempo]);

  return <canvas ref={canvasRef} className="song-art-background" />;
}
