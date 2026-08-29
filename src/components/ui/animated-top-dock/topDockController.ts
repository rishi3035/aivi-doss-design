export interface TopDockOptions {
  proximity?: number;
  spring?: number;
  damping?: number;
  widthGrowth?: number;
  heightGrowth?: number;
  drop?: number;
  axis?: "x" | "y";
  distribute?: boolean;
  lockTrack?: boolean;
}

export function createTopDockController(
  root: HTMLElement,
  getOptions: () => TopDockOptions
) {
  let frameId = 0;
  let isPointerInside = false;
  let pointerX = -9999;
  let pointerY = -9999;

  const items = Array.from(
    root.querySelectorAll<HTMLElement>("[data-dock-item]")
  );

  const states = items.map((el) => {
    const rect = el.getBoundingClientRect();
    return {
      el,
      restWidth: rect.width || 40,
      restHeight: rect.height || 36,
      value: 0,
      velocity: 0,
      target: 0,
    };
  });

  const smoothstep = (x: number) => x * x * (3 - 2 * x);
  const clamp = (val: number, min: number, max: number) =>
    Math.min(Math.max(val, min), max);

  const measure = () => {
    states.forEach((s) => {
      // Temporarily clear inline size to measure natural bounds
      s.el.style.width = "";
      s.el.style.height = "";
      s.el.style.transform = "";
      const rect = s.el.getBoundingClientRect();
      s.restWidth = rect.width || 40;
      s.restHeight = rect.height || 36;
    });
  };

  const update = () => {
    const opts = getOptions();
    const proximity = opts.proximity ?? 122;
    const spring = opts.spring ?? 0.19;
    const damping = opts.damping ?? 0.7;
    const widthGrowth = opts.widthGrowth ?? 17;
    const heightGrowth = opts.heightGrowth ?? 16;
    const drop = opts.drop ?? 3.5;

    let maxInfluence = 0;
    let anyMoving = false;

    states.forEach((s) => {
      if (isPointerInside) {
        const rect = s.el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dist =
          opts.axis === "y"
            ? Math.abs(pointerY - centerY)
            : Math.abs(pointerX - centerX);

        const rawInf = clamp(1 - dist / proximity, 0, 1);
        s.target = smoothstep(rawInf);
      } else if (!s.el.matches(":focus-visible")) {
        s.target = 0;
      }

      const force = (s.target - s.value) * spring;
      s.velocity += force;
      s.velocity *= damping;
      s.value += s.velocity;

      if (Math.abs(s.velocity) > 0.0001 || Math.abs(s.target - s.value) > 0.0001) {
        anyMoving = true;
      }

      if (s.value > maxInfluence) {
        maxInfluence = s.value;
      }

      // Apply spring transforms
      const currentDrop = s.value * drop;
      const currentScale = 1 + s.value * 0.12;

      s.el.style.transform = `translateY(${currentDrop.toFixed(2)}px) scale(${currentScale.toFixed(3)})`;
      if (s.value > 0.01) {
        s.el.setAttribute("data-dock-active", "true");
      } else {
        s.el.removeAttribute("data-dock-active");
      }
    });

    root.setAttribute("data-dock-max", maxInfluence.toFixed(2));
    root.setAttribute("data-dock-state", anyMoving ? "active" : "idle");

    if (anyMoving || isPointerInside) {
      frameId = requestAnimationFrame(update);
    } else {
      frameId = 0;
    }
  };

  const startLoop = () => {
    if (!frameId) {
      frameId = requestAnimationFrame(update);
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    isPointerInside = true;
    pointerX = e.clientX;
    pointerY = e.clientY;
    startLoop();
  };

  const onPointerLeave = () => {
    isPointerInside = false;
    pointerX = -9999;
    pointerY = -9999;
    startLoop();
  };

  const onFocusIn = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    const found = states.find((s) => s.el === target || s.el.contains(target));
    if (found) {
      found.target = 1;
      startLoop();
    }
  };

  const onFocusOut = () => {
    startLoop();
  };

  window.addEventListener("resize", measure);
  root.addEventListener("pointermove", onPointerMove, { passive: true });
  root.addEventListener("pointerleave", onPointerLeave, { passive: true });
  root.addEventListener("focusin", onFocusIn);
  root.addEventListener("focusout", onFocusOut);

  measure();

  return () => {
    if (frameId) cancelAnimationFrame(frameId);
    window.removeEventListener("resize", measure);
    root.removeEventListener("pointermove", onPointerMove);
    root.removeEventListener("pointerleave", onPointerLeave);
    root.removeEventListener("focusin", onFocusIn);
    root.removeEventListener("focusout", onFocusOut);
  };
}
