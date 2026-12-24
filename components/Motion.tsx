"use client";

import { useEffect } from "react";

/** Counts the number inside an element up from zero, keeping its commas, decimals and suffix. */
function countUp(el: HTMLElement) {
  const node = el.firstChild;
  const final = node?.nodeValue ?? "";
  const match = final.match(/[\d,]+(\.\d+)?/);
  if (!node || !match) return;
  const target = parseFloat(match[0].replace(/,/g, ""));
  const decimals = match[1] ? match[1].length - 1 : 0;
  const format = new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: match[0].includes(",") });
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min((now - start) / 1400, 1);
    node.nodeValue = t === 1 ? final : final.replace(match[0], format.format(target * (1 - Math.pow(1 - t, 4))));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * Plays each [data-in] block once when it scrolls into view, and counts up each [data-count] number.
 * Without JavaScript, or with reduced motion, everything is simply visible.
 */
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blocks = document.querySelectorAll<HTMLElement>("[data-in], [data-count]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          io.unobserve(target);
          target.classList.add("in");
          if (target.hasAttribute("data-count")) countUp(target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    blocks.forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in"); // already on screen, or scrolled past
      else io.observe(el);
    });
    document.documentElement.dataset.motion = "on";

    // The hero cards lean gently towards the pointer.
    const hero = document.querySelector<HTMLElement>(".hero");
    const lean = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hero?.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
      hero?.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    hero?.addEventListener("pointermove", lean);
    return () => {
      hero?.removeEventListener("pointermove", lean);
      io.disconnect();
      delete document.documentElement.dataset.motion;
    };
  }, []);

  return null;
}
