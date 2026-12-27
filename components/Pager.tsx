"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "@/data/portfolio";

/** Phones only: dots and arrows for the swipeable list placed right before it. */
export default function Pager({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const list = () => ref.current?.previousElementSibling as HTMLElement | null;
  const step = (el: HTMLElement) => (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;

  useEffect(() => {
    const el = list();
    if (!el) return;
    const read = () => setActive(Math.min(Math.max(Math.round(el.scrollLeft / (step(el) || 1)), 0), count - 1));
    el.addEventListener("scroll", read, { passive: true });
    return () => el.removeEventListener("scroll", read);
  }, [count]);

  const go = (to: number) => {
    const el = list();
    el?.scrollTo({ left: to * step(el), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <div className="pager" ref={ref}>
      <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label={copy.previous}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
      <span aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} className={i === active ? "is-now" : ""} />)}</span>
      <button type="button" onClick={() => go(active + 1)} disabled={active === count - 1} aria-label={copy.next}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
    </div>
  );
}
