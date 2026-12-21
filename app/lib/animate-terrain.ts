import { createRenderer, INTRO_DURATION } from "./terrain-renderer";

const REDUCED_RISE = 0.55;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function animateTerrain(
  stage: HTMLElement,
  canvas: HTMLCanvasElement,
  portrait: HTMLElement,
  north: HTMLElement,
  summit: HTMLElement,
) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const renderer = createRenderer(context, portrait, north, summit);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");

  let reduced = reducedMotion.matches;
  let target = 0;
  let progress = 0;
  let pointerTarget = 0;
  let pointer = 0;
  let visible = true;
  let frame = 0;
  const introStart = performance.now();

  const readScroll = () => {
    const rect = stage.getBoundingClientRect();
    const span = rect.height - renderer.height;
    target = span > 0 ? clamp(-rect.top / span) : 0;
    visible = rect.bottom > 0 && rect.top < window.innerHeight;

    if (rect.bottom < renderer.height) {
      summit.querySelector<HTMLElement>(":popover-open")?.hidePopover();
    }
  };

  const tick = (now: number) => {
    frame = 0;
    if (reduced) {
      progress = target;
      pointer = 0;
    } else {
      progress += (target - progress) * 0.12;
      pointer += (pointerTarget - pointer) * 0.06;
      if (Math.abs(target - progress) < 0.0004) progress = target;
    }
    if (!visible) return;
    const elapsed = reduced ? INTRO_DURATION : Math.max(0, now - introStart);
    const rise = reduced ? REDUCED_RISE : progress * progress * (3 - 2 * progress);
    renderer.draw(elapsed, rise, pointer);

    const introRunning = elapsed < INTRO_DURATION;
    const settled = reduced || (progress === target && Math.abs(pointerTarget - pointer) < 0.001);
    if (introRunning || !settled) request();
  };

  const request = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const onScroll = () => {
    const wasVisible = visible;
    readScroll();
    if (visible && (!reduced || !wasVisible)) request();
  };

  const onResize = () => {
    renderer.resize();
    readScroll();
    request();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (reduced || !finePointer.matches || !visible || target === 0) return;
    pointerTarget = (event.clientX / window.innerWidth - 0.5) * 2;
    request();
  };

  const onMotionChange = () => {
    reduced = reducedMotion.matches;
    pointerTarget = 0;
    request();
  };

  onResize();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  reducedMotion.addEventListener("change", onMotionChange);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointerMove);
    reducedMotion.removeEventListener("change", onMotionChange);
  };
}
