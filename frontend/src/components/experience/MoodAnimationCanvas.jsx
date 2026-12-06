import { useEffect, useRef } from "react";

function drawStar(context, x, y, spikes, outerRadius, innerRadius, color, alpha) {
  context.save();
  context.globalAlpha = alpha;
  context.beginPath();
  let rotation = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  context.moveTo(x, y - outerRadius);
  for (let index = 0; index < spikes; index += 1) {
    context.lineTo(x + Math.cos(rotation) * outerRadius, y + Math.sin(rotation) * outerRadius);
    rotation += step;
    context.lineTo(x + Math.cos(rotation) * innerRadius, y + Math.sin(rotation) * innerRadius);
    rotation += step;
  }
  context.closePath();
  context.fillStyle = color;
  context.fill();
  context.restore();
}

function drawHeart(context, x, y, size, alpha) {
  context.save();
  context.globalAlpha = alpha;
  context.fillStyle = "#ff69b4";
  context.beginPath();
  const curveHeight = size * 0.3;
  context.moveTo(x, y + curveHeight);
  context.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + curveHeight);
  context.bezierCurveTo(x - size / 2, y + (size + curveHeight) / 2, x, y + (size + curveHeight) / 1.4, x, y + size);
  context.bezierCurveTo(x, y + (size + curveHeight) / 1.4, x + size / 2, y + (size + curveHeight) / 2, x + size / 2, y + curveHeight);
  context.bezierCurveTo(x + size / 2, y, x, y, x, y + curveHeight);
  context.closePath();
  context.fill();
  context.restore();
}

export default function MoodAnimationCanvas({ mood }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let animationFrame = 0;
    let particles = [];
    let tick = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const spawnParticle = () => {
      if (mood === "angry") {
        particles.push({
          x: Math.random() * width,
          y: height + 5,
          vx: (Math.random() - 0.5) * 1.6,
          vy: -(1.8 + Math.random() * 2.5),
          size: 3 + Math.random() * 5,
          alpha: 1,
          color: Math.random() > 0.4 ? "#ff5722" : "#ffca28",
        });
      } else if (mood === "bored" && tick % 45 === 0) {
        particles.push({
          x: width * 0.55 + Math.random() * 40,
          y: height * 0.55,
          vx: 0.35,
          vy: -0.55,
          size: 14 + Math.random() * 6,
          alpha: 0.85,
        });
      } else if (mood === "happy") {
        const colors = ["#ffd54f", "#ff8a65", "#4fc3f7", "#aed581", "#f06292"];
        particles.push({
          x: Math.random() * width,
          y: height + 5,
          vx: (Math.random() - 0.5) * 2.2,
          vy: -(1.5 + Math.random() * 2.5),
          size: 4 + Math.random() * 4,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          type: Math.random() > 0.4 ? "star" : "note",
        });
      } else if (mood === "motivated") {
        particles.push({
          x: Math.random() * width,
          y: height + 10,
          vx: 0.5,
          vy: -(3 + Math.random() * 3.5),
          size: 8 + Math.random() * 6,
          alpha: 1,
        });
      } else if (mood === "romantic" && tick % 14 === 0) {
        particles.push({
          x: 25 + Math.random() * Math.max(0, width - 50),
          y: height - 15,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -(0.9 + Math.random() * 1.1),
          size: 10 + Math.random() * 8,
          alpha: 0.9,
        });
      } else if (mood === "sad") {
        particles.push({
          x: Math.random() * width,
          y: -10,
          vx: 0,
          vy: 3.5 + Math.random() * 2.5,
          length: 10 + Math.random() * 8,
          alpha: 0.55,
        });
      }
    };

    const drawWaves = () => {
      for (let layer = 0; layer < 3; layer += 1) {
        context.beginPath();
        context.moveTo(0, height);
        for (let x = 0; x <= width; x += 10) {
          const y = height * 0.65 + Math.sin(x * 0.02 + tick * 0.03 + layer) * 12 + layer * 14;
          context.lineTo(x, y);
        }
        context.lineTo(width, height);
        context.closePath();
        context.fillStyle = `rgba(100, 223, 223, ${0.12 - layer * 0.03})`;
        context.fill();
      }
    };

    const drawBoredWave = () => {
      context.beginPath();
      context.moveTo(0, height);
      for (let x = 0; x <= width; x += 12) {
        const y = height * 0.72 + Math.sin(x * 0.018 + tick * 0.015) * 8;
        context.lineTo(x, y);
      }
      context.lineTo(width, height);
      context.closePath();
      context.fillStyle = "rgba(138, 121, 184, 0.16)";
      context.fill();
    };

    const drawLightning = () => {
      context.strokeStyle = "rgba(145, 178, 255, 0.7)";
      context.lineWidth = 1.6;
      for (let bolt = 0; bolt < 2; bolt += 1) {
        let x = Math.random() * width * 0.3;
        let y = Math.random() * height;
        context.beginPath();
        context.moveTo(x, y);
        for (let segment = 0; segment < 6; segment += 1) {
          x += (width * 0.7) / 6;
          y += (Math.random() - 0.5) * 32;
          context.lineTo(x, y);
        }
        context.stroke();
      }
    };

    const drawParticles = () => {
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.alpha -= 0.012;

        if (mood === "angry") {
          context.save();
          context.globalAlpha = Math.max(0, particle.alpha);
          context.fillStyle = particle.color;
          context.beginPath();
          context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          context.fill();
          context.restore();
        } else if (mood === "bored") {
          context.save();
          context.globalAlpha = Math.max(0, particle.alpha);
          context.fillStyle = "#c5b8e8";
          context.font = `bold ${particle.size}px Manrope, sans-serif`;
          context.fillText("Z", particle.x, particle.y);
          context.restore();
        } else if (mood === "happy") {
          if (particle.type === "star") {
            drawStar(context, particle.x, particle.y, 5, particle.size, particle.size * 0.45, particle.color, Math.max(0, particle.alpha));
          } else {
            context.save();
            context.globalAlpha = Math.max(0, particle.alpha);
            context.fillStyle = particle.color;
            context.font = "14px sans-serif";
            context.fillText("♪", particle.x, particle.y);
            context.restore();
          }
        } else if (mood === "motivated") {
          context.save();
          context.globalAlpha = Math.max(0, particle.alpha);
          context.strokeStyle = "#ffab40";
          context.lineWidth = 2;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(particle.x, particle.y - particle.size * 1.6);
          context.moveTo(particle.x - 4, particle.y - particle.size * 1.1);
          context.lineTo(particle.x, particle.y - particle.size * 1.6);
          context.lineTo(particle.x + 4, particle.y - particle.size * 1.1);
          context.stroke();
          context.restore();
        } else if (mood === "romantic") {
          drawHeart(context, particle.x, particle.y, particle.size, Math.max(0, particle.alpha));
        } else if (mood === "sad") {
          context.save();
          context.globalAlpha = Math.max(0, particle.alpha);
          context.strokeStyle = "#7aa7ff";
          context.lineWidth = 1.5;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(particle.x, particle.y + particle.length);
          context.stroke();
          context.restore();
        }

        if (particle.alpha <= 0 || particle.y < -20 || particle.y > height + 25) {
          particles.splice(index, 1);
        }
      }
    };

    const render = () => {
      tick += 1;
      context.clearRect(0, 0, width, height);

      if (["angry", "happy", "motivated", "sad"].includes(mood) && tick % 3 === 0) {
        spawnParticle();
      } else if (["bored", "romantic"].includes(mood)) {
        spawnParticle();
      }

      if (mood === "relaxed") drawWaves();
      if (mood === "bored") drawBoredWave();
      if (mood === "stressed") drawLightning();

      drawParticles();
      animationFrame = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    animationFrame = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, [mood]);

  return <canvas ref={canvasRef} className="mood-animation-canvas" aria-hidden="true" />;
}
