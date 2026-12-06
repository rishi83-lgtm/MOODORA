/* Moodora's supplied vanilla animation helpers adapted for React mount/unmount. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const noop = () => {};

export const MoodoraFX = {
  notes(count = 14, root = document) {
    if ($(".notes", root)) return noop;
    const box = document.createElement("div");
    box.className = "notes";
    box.setAttribute("aria-hidden", "true");
    for (let index = 0; index < count; index += 1) {
      const note = document.createElement("span");
      note.className = "note";
      note.textContent = ["♪", "♫", "♩", "♬"][index % 4];
      note.style.cssText = `left:${Math.random() * 96}%;animation-delay:${-Math.random() * 16}s;animation-duration:${14 + Math.random() * 10}s;font-size:${1 + Math.random() * 1.2}rem`;
      box.appendChild(note);
    }

    const aurora = $(".aurora", root);
    aurora ? aurora.after(box) : document.body.prepend(box);
    return () => box.remove();
  },

  wave(selector = ".wave", count = 46, root = document) {
    const wave = $(selector, root);
    if (!wave || wave.children.length) return noop;
    const bars = [];
    for (let index = 0; index < count; index += 1) {
      const bar = document.createElement("i");
      bar.style.animationDelay = `${-Math.random() * 1.4}s`;
      bar.style.animationDuration = `${0.8 + Math.random() * 1.1}s`;
      wave.appendChild(bar);
      bars.push(bar);
    }
    return () => bars.forEach((bar) => bar.remove());
  },

  orbit(selector = ".orb", emojis = ["🎵", "🌙", "💜", "✨", "🎧", "⭐"], root = document) {
    const orb = $(selector, root);
    if (!orb || $(".orbit", orb)) return noop;
    const orbit = document.createElement("div");
    orbit.className = "orbit";
    orbit.setAttribute("aria-hidden", "true");
    emojis.forEach((emoji, index) => {
      const item = document.createElement("span");
      const angle = (Math.PI * 2 * index) / emojis.length;
      item.textContent = emoji;
      item.style.left = `${50 + 50 * Math.cos(angle)}%`;
      item.style.top = `${50 + 50 * Math.sin(angle)}%`;
      orbit.appendChild(item);
    });
    orb.appendChild(orbit);
    return () => orbit.remove();
  },

  progress() {
    if ($(".prog")) return noop;
    const progress = document.createElement("div");
    progress.className = "prog";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);
    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.width = `${(window.scrollY / max) * 100}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      progress.remove();
    };
  },

  reveal(selector = "section", root = document) {
    if (!("IntersectionObserver" in window)) return noop;
    const sections = $$(selector, root);
    if (!sections.length) return noop;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    sections.forEach((section) => {
      section.classList.add("rv");
      observer.observe(section);
    });
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove("rv", "in"));
    };
  },

  stagger(selector, step = 80, start = 150, root = document) {
    const elements = $$(selector, root);
    const previousDelays = elements.map((element) => element.style.animationDelay);
    elements.forEach((element, index) => {
      element.style.animationDelay = `${(start + index * step) / 1000}s`;
    });
    return () => elements.forEach((element, index) => {
      element.style.animationDelay = previousDelays[index];
    });
  },

  burst(element, emoji = "✨", count = 10) {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement("span");
      const angle = (Math.PI * 2 * index) / count + Math.random() * 0.5;
      const distance = 70 + Math.random() * 60;
      particle.className = "bp";
      particle.textContent = emoji;
      particle.style.cssText = `left:${centerX}px;top:${centerY}px;--dx:${Math.cos(angle) * distance}px;--dy:${Math.sin(angle) * distance - 30}px;--r:${(Math.random() - 0.5) * 160}deg`;
      document.body.appendChild(particle);
      window.setTimeout(() => particle.remove(), 1150);
    }
  },

  beat(button) {
    if (!button) return;
    button.classList.add("beat");
    window.setTimeout(() => button.classList.remove("beat"), 700);
  },

  moodGlow(firstColor, secondColor) {
    document.documentElement.style.setProperty("--g1", firstColor);
    document.documentElement.style.setProperty("--g2", secondColor);
  },

  play(song, isPlaying = true) {
    $$(".song.playing").forEach((item) => item.classList.remove("playing"));
    if (song && isPlaying) song.classList.add("playing");
  },

  replay(element, className = "go", duration = 1800) {
    if (!element) return;
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
    window.setTimeout(() => element.classList.remove(className), duration);
  },

  init(root = document) {
    const cleanups = [
      this.notes(14, root),
      this.progress(),
      this.wave(".wave", 46, root),
      this.orbit(".orb", undefined, root),
      this.reveal("section", root),
      this.stagger(".mood", 80, 150, root),
    ];
    return () => cleanups.forEach((cleanup) => cleanup());
  },
};

if (typeof window !== "undefined") window.MoodoraFX = MoodoraFX;
