import { useEffect, useRef } from "react";
import { MOOD_BY_ID } from "../../services/moodConfig.js";

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const POINT_COUNT = 144;

export default function NeuroVisualCanvas({ mood, isPlaying, audioRef, breathProgressRef }) {
  const canvasRef = useRef(null);
  const analyserRef = useRef(null);
  const contextRef = useRef(null);
  const sourceRef = useRef(null);
  const frequencyDataRef = useRef(new Uint8Array(32));

  useEffect(() => {
    const audio = audioRef?.current;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audio || !isPlaying || !AudioContextClass || sourceRef.current) return;

    const sourceUrl = audio.currentSrc || audio.src;
    if (!sourceUrl) return;

    try {
      if (new URL(sourceUrl, window.location.href).origin !== window.location.origin) return;
      const context = new AudioContextClass();
      const analyser = context.createAnalyser();
      analyser.fftSize = 64;
      const source = context.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(context.destination);
      contextRef.current = context;
      analyserRef.current = analyser;
      sourceRef.current = source;
      context.resume().catch(() => {
        analyserRef.current = null;
      });
    } catch {
      analyserRef.current = null;
    }
  }, [audioRef, isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const moodOption = MOOD_BY_ID[mood] || MOOD_BY_ID.relaxed;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let smoothEnergy = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const render = () => {
      const centerX = width / 2;
      const centerY = height / 2;
      const scale = Math.min(width, height);
      const maxRadius = scale * 0.44;
      const coreRadius = scale * 0.12;
      const breath = breathProgressRef.current;
      const analyser = analyserRef.current;
      let energy = isPlaying ? 0.28 : 0.08;

      if (isPlaying && analyser) {
        analyser.getByteFrequencyData(frequencyDataRef.current);
        energy = frequencyDataRef.current.reduce((total, value) => total + value, 0)
          / (frequencyDataRef.current.length * 255);
      }
      smoothEnergy += (energy - smoothEnergy) * 0.06;
      time += reducedMotion ? 0 : 0.003 + (isPlaying ? 0.005 : 0);
      context.clearRect(0, 0, width, height);

      const halo = context.createRadialGradient(centerX, centerY, coreRadius, centerX, centerY, maxRadius);
      halo.addColorStop(0, `${moodOption.colors[0]}30`);
      halo.addColorStop(0.55, `${moodOption.colors[1]}18`);
      halo.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = halo;
      context.beginPath();
      context.arc(centerX, centerY, maxRadius, 0, Math.PI * 2);
      context.fill();

      for (let layer = 0; layer < 4; layer += 1) {
        const phase = time * 0.75 + layer * Math.PI / 2;
        const radius = coreRadius * 1.55 + ((layer + 1) / 4) * maxRadius * 0.62 + breath * scale * 0.04;
        context.beginPath();
        for (let segment = 0; segment <= 96; segment += 1) {
          const angle = segment / 96 * Math.PI * 2;
          const ripple = Math.sin(angle * 3 + phase) * 5
            + Math.cos(angle * 2 - phase * 0.8) * 4
            + smoothEnergy * 9 * Math.sin(angle * 4 + time);
          const x = centerX + Math.cos(angle) * (radius + ripple);
          const y = centerY + Math.sin(angle) * (radius + ripple);
          if (segment === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.closePath();
        context.globalAlpha = 0.12 + (isPlaying ? 0.1 : 0);
        context.strokeStyle = layer % 2 ? moodOption.colors[1] : moodOption.colors[0];
        context.lineWidth = 1.4;
        context.stroke();
      }
      context.globalAlpha = 1;

      const spread = maxRadius * (0.78 + breath * 0.18 + smoothEnergy * 0.12);
      for (let index = 1; index <= POINT_COUNT; index += 1) {
        const fraction = index / POINT_COUNT;
        const angle = index * GOLDEN_ANGLE + time * 0.18;
        const wave = Math.sin(fraction * Math.PI * 3 - time * 1.4) * (3 + smoothEnergy * 6);
        const radius = coreRadius * 0.72 + Math.sqrt(fraction) * (spread - coreRadius * 0.6) + wave;
        const fade = Math.sin(fraction * Math.PI);
        const size = 1.5 + fade * 2.5;
        context.globalAlpha = (0.18 + fade * 0.48) * (0.55 + (isPlaying ? 0.45 : 0));
        context.fillStyle = index % 3 ? moodOption.colors[0] : moodOption.colors[2] || "#ffffff";
        context.beginPath();
        context.arc(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius, size, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;

      const ringRadius = coreRadius * 1.15 + breath * maxRadius * 0.56;
      context.beginPath();
      context.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
      context.strokeStyle = moodOption.colors[2] || "#ffffff";
      context.globalAlpha = 0.28 + breath * 0.32;
      context.lineWidth = 1.5;
      context.shadowBlur = 18;
      context.shadowColor = moodOption.colors[0];
      context.stroke();
      context.shadowBlur = 0;
      context.globalAlpha = 1;

      if (!reducedMotion) animationFrame = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    render();
    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, [mood, isPlaying, breathProgressRef]);

  useEffect(() => () => {
    if (contextRef.current && contextRef.current.state !== "closed") {
      contextRef.current.close().catch(() => {});
    }
  }, []);

  return <canvas ref={canvasRef} className="sanctuary-canvas" aria-hidden="true" />;
}
