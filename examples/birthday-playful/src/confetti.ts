const COLORS = ["#FF6B8B", "#FFD93D", "#6BCB77", "#6EC5FF", "#B28DFF"];

// One short burst of confetti from a point. Skipped when the visitor prefers reduced motion.
export function burst(x: number, y: number) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div");
  layer.className = "confetti-layer";
  document.body.appendChild(layer);
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("i");
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 160;
    piece.style.left = `${x}px`;
    piece.style.top = `${y}px`;
    piece.style.background = COLORS[i % COLORS.length];
    piece.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * dist - 60}px`);
    piece.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
    layer.appendChild(piece);
  }
  setTimeout(() => layer.remove(), 1400);
}
