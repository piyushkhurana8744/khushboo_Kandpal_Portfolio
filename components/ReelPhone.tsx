"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { copy, person, reels } from "@/data/portfolio";

/** A pinned phone. Scrolling the page swipes it through the reels; the list jumps straight to one. */
export default function ReelPhone() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const read = () => {
      const el = ref.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const progress = Math.min(Math.max(-top / (height - innerHeight), 0), 0.999);
      setActive(Math.floor(progress * reels.length));
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => {
      removeEventListener("scroll", read);
      removeEventListener("resize", read);
    };
  }, []);

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const { top, height } = el.getBoundingClientRect();
    scrollTo({ top: scrollY + top + ((height - innerHeight) * (i + 0.5)) / reels.length });
  };

  return (
    <div className="swipe" ref={ref} style={{ "--n": reels.length } as React.CSSProperties}>
      <div className="swipe-stage wrap">
        <div className="swipe-now">
          <h2>{copy.reelsTitle}</h2>
          <p className="swipe-views" key={active}>{reels[active].label}</p>
          <p className="swipe-title">views on <b>{reels[active].title}</b></p>
        </div>
        <div className="phone">
          <div className="phone-screen">
            <div className="phone-track" style={{ transform: `translateY(${-active * 100}%)` }}>
              {reels.map((r, i) => (
                <div className="phone-reel" key={r.title} aria-hidden={i !== active}>
                  <Image src={r.image} alt={r.alt} fill sizes="340px" quality={88} />
                  <p><b>{person.instagramHandle}</b>{r.title}</p>
                </div>
              ))}
            </div>
          </div>
          <span className="note">{copy.reelsNote}</span>
        </div>
        <ol className="swipe-list">
          {reels.map((r, i) => (
            <li key={r.title}>
              <button type="button" onClick={() => jump(i)} aria-current={i === active ? "true" : undefined}>
                <Image src={r.image} alt="" width={56} height={56} />
                <span>{r.title}</span><b>{r.label}</b>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
