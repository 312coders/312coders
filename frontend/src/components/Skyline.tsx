import { useEffect, useRef } from "react";

// A made-up Chicago skyline drawn in ones and zeros, with an "L" train running past.
// Each building is a list of [columns, rows] steps from its base to its top. "antennas" are single columns.
type Building = { steps: [number, number][]; antennas?: [number, number][]; slant?: boolean };
const buildings: Building[] = [
  { steps: [[9, 5]] },
  { steps: [[7, 9]] },
  { steps: [[10, 6], [4, 2]] },
  { steps: [[8, 11]], slant: true },
  { steps: [[6, 7]] },
  { steps: [[12, 7], [9, 4], [5, 3]], antennas: [[-2, 3], [1, 3]] },
  { steps: [[8, 8]] },
  { steps: [[5, 10]] },
  { steps: [[5, 10]] },
  { steps: [[9, 6]] },
  { steps: [[7, 9], [5, 2], [3, 1]] },
  { steps: [[11, 5]] },
  { steps: [[10, 4], [8, 5], [6, 4]], antennas: [[-2, 3], [1, 3]] },
  { steps: [[7, 7]] },
  { steps: [[9, 10], [3, 1]] },
  { steps: [[10, 5]] },
  { steps: [[6, 8]] },
];
const GAP = 1;
const ROWS = 19;
const CARS = 4;
const CAR = 9;
const TRAIN = CARS * (CAR + 1);

const random = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };

// Which building (0 = none) fills each cell. Repeats sideways so any screen width is covered.
function layout(cols: number, offset = 0) {
  const total = buildings.reduce((sum, b) => sum + b.steps[0][0] + GAP, 0);
  const cells = new Uint8Array(cols * ROWS);
  // Center the tallest tower on narrow screens.
  const middle = buildings.slice(0, 5).reduce((sum, b) => sum + b.steps[0][0] + GAP, 0) + 6;
  const shift = offset + (cols < total ? middle - Math.floor(cols / 2) : -Math.floor((cols - total) / 2));
  const set = (x: number, row: number, id: number) => {
    if (x >= 0 && x < cols && row >= 0 && row < ROWS) cells[(ROWS - 1 - row) * cols + x] = id;
  };
  for (let repeat = -4; repeat <= 4; repeat++) {
    let left = repeat * total - shift;
    buildings.forEach((b, i) => {
      const width = b.steps[0][0];
      const center = left + width / 2;
      let row = 0;
      for (const [w, h] of b.steps) {
        for (let y = 0; y < h; y++, row++) for (let x = 0; x < w; x++) {
          if (b.slant && row - (h - 5) > x * 0.7) continue;
          set(Math.floor(center - w / 2) + x, row, i + 1);
        }
      }
      for (const [x, h] of b.antennas ?? []) for (let y = 0; y < h; y++) set(Math.floor(center) + x, row + y, i + 1);
      left += width + GAP;
    });
  }
  return cells;
}

function Skyline() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let cols = 0, cw = 0, ch = 0, cells = new Uint8Array(), back = new Uint8Array(), bits = new Uint8Array();
    let tick = 0, stopAt = 0, trainAt = -1, built = 0, timer = 0;
    let pointer: { x: number; y: number } | null = null;

    const size = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      ch = height / ROWS;
      cols = Math.ceil(width / (ch * 0.72));
      cw = width / cols;
      cells = layout(cols);
      back = layout(cols, 37); // the same buildings, shifted, as a paler row behind
      bits = Uint8Array.from(cells, (_, i) => (random(i) > 0.5 ? 1 : 0));
      ctx.font = `700 ${ch * 1.02}px ui-monospace, Menlo, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < cells.length; i++) {
        const id = cells[i];
        if (!id && !back[i]) continue;
        const x = i % cols, y = Math.floor(i / cols);
        if (ROWS - y > built) continue;
        const px = (x + 0.5) * cw, py = (y + 0.5) * ch;
        const near = pointer && Math.hypot(px - pointer.x, py - pointer.y) < ch * 3.2;
        ctx.fillStyle = near ? "#fff" : !id ? "#8fd6f2" : random(i * 3.7) > 0.93 ? "#fff" : id % 2 ? "#0b2536" : "#14506f";
        ctx.fillText(near && Math.random() > 0.5 ? String(1 - bits[i]) : String(bits[i]), px, py);
      }
      if (trainAt < 0) return;
      for (let car = 0; car < CARS; car++) {
        const left = trainAt - (car + 1) * (CAR + 1);
        ctx.fillStyle = "#e4002b";
        ctx.fillRect(left * cw, (ROWS - 3) * ch, CAR * cw, ch * 2.4);
        ctx.fillStyle = "#fff";
        for (let k = 1; k < CAR - 1; k++) ctx.fillText(String("100111000"[(k + car) % 9]), (left + k + 0.5) * cw, (ROWS - 1.8) * ch);
      }
    };

    const step = () => {
      tick++;
      if (built < ROWS) built++;
      for (let n = 0; n < cols / 3; n++) { const i = Math.floor(Math.random() * bits.length); bits[i] ^= 1; }
      if (trainAt >= 0 && built >= ROWS) trainAt += Math.max(1, cols / 70);
      if (trainAt > cols + TRAIN) trainAt = -1;
      draw();
      // Everything settles once the train is gone, until someone comes back or touches it.
      if (tick >= stopAt && trainAt < 0) { clearInterval(timer); timer = 0; }
    };
    const run = (ticks: number) => {
      if (still.matches) return;
      stopAt = Math.max(stopAt, tick + ticks);
      if (!timer) timer = window.setInterval(step, 70);
    };

    size();
    if (still.matches) { built = ROWS; draw(); }
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { if (trainAt < 0) trainAt = 0; run(60); }
      else { clearInterval(timer); timer = 0; }
    }, { threshold: 0.3 });
    seen.observe(canvas);

    let lastWidth = canvas.clientWidth;
    const resized = new ResizeObserver(() => {
      if (canvas.clientWidth === lastWidth) return;
      lastWidth = canvas.clientWidth;
      size();
      draw();
    });
    resized.observe(canvas);

    const move = (e: PointerEvent) => { pointer = { x: e.offsetX, y: e.offsetY }; run(12); };
    const leave = () => { pointer = null; run(2); };
    const tap = (e: PointerEvent) => { move(e); if (trainAt < 0 && !still.matches) trainAt = 0; };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    canvas.addEventListener("pointerdown", tap);
    return () => { clearInterval(timer); seen.disconnect(); resized.disconnect(); };
  }, []);

  return <canvas ref={ref} className="skyline" aria-hidden="true" />;
}

export default Skyline;
