import * as THREE from "three";
import type { Project } from "../data/profile";
import { wrapText } from "../lib/wrapText";

/** Deterministic PRNG so each card's generated art is stable. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function draw(ctx: CanvasRenderingContext2D, p: Project, i: number, W: number, H: number) {
  const rand = rng(i * 977 + 13);
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#07070b";
  ctx.fillRect(0, 0, W, H);

  // colour glow
  const g = ctx.createRadialGradient(W * 0.72, H * 0.38, 0, W * 0.72, H * 0.38, W * 0.65);
  g.addColorStop(0, p.color + "55");
  g.addColorStop(1, "#00000000");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // fine grid
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 40) (ctx.beginPath(), ctx.moveTo(x, 0), ctx.lineTo(x, H), ctx.stroke());
  for (let y = 0; y < H; y += 40) (ctx.beginPath(), ctx.moveTo(0, y), ctx.lineTo(W, y), ctx.stroke());

  // generative "network" motif: nodes + edges
  const nodes = Array.from({ length: 26 }, () => ({ x: W * (0.42 + rand() * 0.55), y: H * (0.1 + rand() * 0.62), r: 2 + rand() * 5 }));
  ctx.strokeStyle = p.color + "70";
  for (let a = 0; a < nodes.length; a++)
    for (let b = a + 1; b < nodes.length; b++) {
      const d = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
      if (d < 190) {
        ctx.globalAlpha = 1 - d / 190;
        ctx.beginPath();
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.stroke();
      }
    }
  ctx.globalAlpha = 1;
  for (const n of nodes) {
    ctx.fillStyle = rand() > 0.7 ? "#ffffff" : p.color;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // labels
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = '500 26px "JetBrains Mono Variable", monospace';
  ctx.fillText(`${String(i + 1).padStart(2, "0")} — ${p.category.toUpperCase()}`, 56, 76);
  ctx.textAlign = "right";
  ctx.fillText(p.year, W - 56, 76);
  ctx.textAlign = "left";

  // title
  ctx.fillStyle = "#ffffff";
  ctx.font = '700 92px "Space Grotesk", sans-serif';
  const lines = wrapText(p.title, W * 0.62, (t) => ctx.measureText(t).width);
  const base = H - 120 - (lines.length - 1) * 92;
  lines.forEach((l, k) => ctx.fillText(l, 56, base + k * 92));

  // tags
  ctx.font = '500 24px "JetBrains Mono Variable", monospace';
  ctx.fillStyle = p.color;
  ctx.fillText(p.tags.join("  /  ").toUpperCase(), 56, H - 56);

  // frame
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
}

/** Card art for the 3D carousel: a screenshot if provided, else generated art. */
export function makeCardTexture(p: Project, i: number): THREE.Texture {
  if (p.image) {
    const t = new THREE.TextureLoader().load(p.image);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const W = 1280, H = 760;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const render = () => {
    draw(ctx, p, i, W, H);
    tex.needsUpdate = true;
  };
  render();
  // redraw once web fonts are ready so canvas text uses them
  document.fonts.load('700 92px "Space Grotesk"').then(() => document.fonts.ready).then(render);
  return tex;
}
