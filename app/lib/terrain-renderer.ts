import { RELIEF as relief } from "./contours";

export const INTRO_DURATION = 1700;
const LINE_DELAY = 40;
const LINE_DURATION = 200;
const PORTRAIT_DELAY = 140;
const PORTRAIT_DURATION = 340;

const INK = [31, 41, 55] as const;
const SKY = [3, 105, 161] as const;
const MAX_TILT = (62 * Math.PI) / 180;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function createRenderer(
  context: CanvasRenderingContext2D,
  portrait: HTMLElement,
  north: HTMLElement,
  summit: HTMLElement,
) {
  const { canvas } = context;
  const linkColor = getComputedStyle(canvas).getPropertyValue("--color-sky-700").trim();
  const { office, peaks, lake, unitsPerKm } = relief;
  const cameraDistance = 20 * unitsPerKm;
  const longest = relief.lines.reduce((max, line) => Math.max(max, line.points.length), 0);
  const buffer = new Float32Array(longest);
  let width = 0;
  let height = 0;
  let mapScale = 1;
  let diameter = 0;
  let mobile = false;
  let officeY = 0;
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    mobile = width < 768 && (height >= width || width < 560);
    officeY = mobile ? height * 0.42 : Math.max(height * 0.48, 122 + height * 0.21);
    mapScale = Math.min(width * (mobile ? 0.109 : 0.062), Math.max(30, (officeY - 115) / 2.72)) / unitsPerKm;
    diameter = Math.round(clamp(Math.min(width * (mobile ? 0.29 : 0.18), height * 0.21), 68, mobile ? 140 : 200));
    portrait.style.width = `${diameter}px`;
  };

  const grid = new Float32Array(4);

  function draw(elapsed: number, rise: number, pointer: number) {
    const intro = clamp(elapsed / INTRO_DURATION);
    const tilt = rise * MAX_TILT;
    const yaw = ((mobile ? 0.12 : -0.06) + pointer * 0.04) * rise;
    const lift = rise * unitsPerKm * 1.8;
    const scale = mapScale * (1 - 0.1 * rise);
    const anchorX = width * (mobile ? 0.46 : 0.68);
    const anchorY = officeY + (mobile ? 0 : rise * height * 0.1);
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);

    const project = (u: number, v: number, z: number, out: Float32Array, offset: number) => {
      const x0 = u - office.x;
      const y0 = v - office.y;
      const x = x0 * cosY - y0 * sinY;
      const y = x0 * sinY + y0 * cosY;
      const yv = y * cosT - z * sinT;
      const depth = cameraDistance / (cameraDistance - (y * sinT + z * cosT));
      out[offset] = anchorX + x * depth * scale;
      out[offset + 1] = anchorY + yv * depth * scale;
    };

    context.clearRect(0, 0, width, height);
    context.lineJoin = "round";
    context.lineCap = "round";

    drawBase();
    drawContours();
    fadeEdges();
    drawLabels();
    north.style.opacity = String(clamp(1 - rise * 6));

    function drawBase() {
      context.strokeStyle = `rgba(31, 41, 55, ${0.035 + rise * 0.04})`;
      context.lineWidth = 1;
      context.beginPath();
      for (let u = 0; u <= relief.width; u += unitsPerKm) {
        project(u, 0, 0, grid, 0);
        project(u, relief.height, 0, grid, 2);
        context.moveTo(grid[0], grid[1]);
        context.lineTo(grid[2], grid[3]);
      }
      for (let v = 0; v <= relief.height; v += unitsPerKm) {
        project(0, v, 0, grid, 0);
        project(relief.width, v, 0, grid, 2);
        context.moveTo(grid[0], grid[1]);
        context.lineTo(grid[2], grid[3]);
      }
      context.stroke();

      context.beginPath();
      for (let i = 0; i < lake.length; i += 2) {
        project(lake[i], lake[i + 1], 0, grid, 0);
        context.lineTo(grid[0], grid[1]);
      }
      context.closePath();
      context.fillStyle = "rgba(14, 165, 233, 0.15)";
      context.fill();
      context.strokeStyle = "rgba(3, 105, 161, 0.55)";
      context.stroke();
    }
    function drawContours() {
      for (const line of relief.lines) {
        const delay = (line.level / relief.levels) * 0.45;
        const reveal = easeOut(clamp((intro - delay) / 0.55));
        if (reveal <= 0) continue;

        const count = line.points.length / 2;
        const visibleCount = reveal >= 1 ? count : Math.max(2, Math.floor(count * reveal));
        const z = line.elevation * lift;
        for (let i = 0; i < visibleCount; i++) {
          project(line.points[i * 2], line.points[i * 2 + 1], z, buffer, i * 2);
        }

        const closed = line.closed && visibleCount === count;
        context.beginPath();
        if (closed) {
          context.moveTo((buffer[count * 2 - 2] + buffer[0]) / 2, (buffer[count * 2 - 1] + buffer[1]) / 2);
          for (let i = 0; i < count; i++) {
            const next = ((i + 1) % count) * 2;
            context.quadraticCurveTo(
              buffer[i * 2],
              buffer[i * 2 + 1],
              (buffer[i * 2] + buffer[next]) / 2,
              (buffer[i * 2 + 1] + buffer[next + 1]) / 2,
            );
          }
          context.closePath();
          if (rise > 0.01) {
            context.fillStyle = `rgba(255, 255, 255, ${0.9 * clamp(rise * 3)})`;
            context.fill();
          }
        } else {
          context.moveTo(buffer[0], buffer[1]);
          for (let i = 1; i < visibleCount - 1; i++) {
            context.quadraticCurveTo(
              buffer[i * 2],
              buffer[i * 2 + 1],
              (buffer[i * 2] + buffer[i * 2 + 2]) / 2,
              (buffer[i * 2 + 1] + buffer[i * 2 + 3]) / 2,
            );
          }
          context.lineTo(buffer[visibleCount * 2 - 2], buffer[visibleCount * 2 - 1]);
        }

        const tint = line.elevation * (0.35 + 0.6 * rise);
        const r = Math.round(INK[0] + (SKY[0] - INK[0]) * tint);
        const g = Math.round(INK[1] + (SKY[1] - INK[1]) * tint);
        const b = Math.round(INK[2] + (SKY[2] - INK[2]) * tint);
        const alpha = (line.major ? 0.36 : 0.16) + line.elevation * 0.3;
        context.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        context.lineWidth = line.major ? 1.35 : 0.8;
        context.stroke();
      }
    }

    function fadeBoundary(x1: number, y1: number, x2: number, y2: number, distance: number) {
      project(x1, y1, 0, grid, 0);
      project(x2, y2, 0, grid, 2);
      const dx = grid[2] - grid[0],
        dy = grid[3] - grid[1];
      const ratio = distance / Math.hypot(dx, dy);
      const fade = context.createLinearGradient(grid[0], grid[1], grid[0] - dy * ratio, grid[1] + dx * ratio);
      fade.addColorStop(0, "white");
      fade.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = fade;
      context.fillRect(0, 0, width, height);
    }

    function fadeEdges() {
      const km = unitsPerKm * scale;
      fadeBoundary(0, 0, relief.width, 0, km * cosT * 1.35);
      fadeBoundary(relief.width, relief.height, 0, relief.height, km * cosT * 1.35);
      fadeBoundary(relief.width, 0, relief.width, relief.height, km * 0.65);

      if (!mobile) {
        const fade = context.createLinearGradient(0, 0, width * 0.56, 0);
        fade.addColorStop(0, "rgba(255,255,255,0.98)");
        fade.addColorStop(0.7, "rgba(255,255,255,0.91)");
        fade.addColorStop(1, "rgba(255,255,255,0)");
        context.fillStyle = fade;
        context.fillRect(0, 0, width, height);
      }
    }
    function drawLabels() {
      context.font = `600 ${mobile ? 11 : 12}px ui-monospace, monospace`;
      context.textBaseline = "middle";
      const label = (name: string, x: number, y: number, color: string) => {
        context.lineWidth = 4;
        context.strokeStyle = "rgba(255,255,255,0.95)";
        context.strokeText(name, x, y);
        context.fillStyle = color;
        context.fillText(name, x, y);
      };
      for (const peak of peaks) {
        project(peak.x, peak.y, peak.elevation * lift, grid, 0);
        const px = grid[0];
        const py = grid[1];
        const clickable = peak.name === "Uetliberg";
        if (clickable) {
          summit.style.setProperty("--peak-x", `${px}px`);
          summit.style.setProperty("--peak-y", `${py}px`);
        }
        context.beginPath();
        context.moveTo(px, py - 6);
        context.lineTo(px + 6, py + 4);
        context.lineTo(px - 6, py + 4);
        context.closePath();
        context.strokeStyle = "white";
        context.lineWidth = 4;
        context.stroke();
        context.fillStyle = "#1f2937";
        context.fill();
        const left = peak.labelSide === "left";
        context.textAlign = left ? "right" : "left";
        label(peak.name, px + (left ? -11 : 11), py, clickable ? linkColor : "#1f2937");
      }

      project(office.x + unitsPerKm * 1.29, office.y + unitsPerKm * 1.33, 0, grid, 0);
      context.textAlign = "center";
      label("Zürichsee", Math.min(grid[0], width - 45), Math.max(grid[1], anchorY + 24), "#0369a1");

      const lineProgress = easeOut(clamp((elapsed - LINE_DELAY) / LINE_DURATION));
      const fade = easeOut(clamp((elapsed - PORTRAIT_DELAY) / PORTRAIT_DURATION));
      const portraitScale = (1 - 0.24 * rise) * (0.96 + 0.04 * fade);
      const portraitBottom = anchorY - (mobile ? 28 : 42) - rise * height * 0.07;
      const portraitY = portraitBottom - (diameter * portraitScale) / 2;
      portrait.style.opacity = fade.toFixed(3);
      portrait.style.transform = `translate3d(${anchorX}px, ${portraitY}px, 0) translate(-50%, -50%) scale(${portraitScale})`;

      context.beginPath();
      context.moveTo(anchorX, anchorY);
      context.lineTo(anchorX, anchorY + (portraitBottom - anchorY) * lineProgress);
      context.strokeStyle = "#0369a1";
      context.lineWidth = 1.5;
      context.stroke();
      context.beginPath();
      context.arc(anchorX, anchorY, 6, 0, 2 * Math.PI);
      context.lineWidth = 5;
      context.strokeStyle = "white";
      context.stroke();
      context.fillStyle = "#0369a1";
      context.fill();
      context.textAlign = mobile ? "left" : "right";
      label("AWS", anchorX + (mobile ? 14 : -14), anchorY, "#0369a1");
    }
  }
  return {
    resize,
    draw,
    get height() {
      return height;
    },
  };
}
