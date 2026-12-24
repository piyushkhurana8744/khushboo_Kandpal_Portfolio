"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { reels } from "@/data/portfolio";

const top = Math.max(...reels.map((r) => r.views));

/** Covers start at one size, then settle so that each cover's area matches its view count. */
export default function ReelWall() {
  const ref = useRef<HTMLOListElement>(null);
  const [even, setEven] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return; // already on screen
    setEven(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setTimeout(() => setEven(false), 350);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="wall" tabIndex={0} role="group" aria-label="Six reels, sized by views">
      <ol ref={ref} className={even ? "wall-list is-even" : "wall-list"}>
        {reels.map((r) => {
          const cover = (
            <Image src={r.image} alt={r.alt} width={530} height={795} sizes="(max-width: 760px) 62vw, 300px" quality={88} />
          );
          return (
            <li key={r.title} style={{ "--s": Math.sqrt(r.views / top).toFixed(4) } as React.CSSProperties}>
              <div className="wall-cover">
                {r.href ? <a href={r.href} target="_blank" rel="noreferrer" aria-label={`Watch ${r.title} on Instagram`}>{cover}</a> : cover}
              </div>
              <p className="wall-views">{r.label}</p>
              <p className="wall-title">{r.title}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
