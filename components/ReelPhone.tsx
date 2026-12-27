"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Shot from "@/components/Shot";
import { copy, person, reels } from "@/data/portfolio";

const last = reels.length - 1;

/**
 * A pinned phone that swipes through the reels as the page scrolls.
 * Every [data-track] moves with one scroll timeline, so the browser can run it off the main thread.
 * React only re-renders when the current reel changes.
 */
export default function ReelPhone() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const easing = reduced ? "steps(2, jump-none)" : "cubic-bezier(.4, .1, .6, .9)"; // a light settle on each reel
    const tracks = [...el.querySelectorAll<HTMLElement>("[data-track]")];
    const hasTimeline = "ViewTimeline" in window;

    const animations = tracks.map((track) => {
      const direction = track.dataset.track === "down" ? 1 : -1;
      const frames = reels.map((_, i) => ({ transform: `translate3d(0, ${direction * i * 100}%, 0)`, easing }));
      if (hasTimeline) {
        const Timeline = (window as unknown as { ViewTimeline: new (o: object) => AnimationTimeline }).ViewTimeline;
        return track.animate(frames, { fill: "both", timeline: new Timeline({ subject: el, axis: "block", inset: "0px" }), rangeStart: "contain 0%", rangeEnd: "contain 100%" } as KeyframeAnimationOptions);
      }
      const animation = track.animate(frames, { duration: 1000, fill: "both" });
      animation.pause();
      return animation;
    });

    let frame = 0;
    const read = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const progress = Math.min(Math.max(-top / (height - innerHeight), 0), 1);
      if (!hasTimeline) animations.forEach((a) => (a.currentTime = progress * 1000));
      setActive(Math.round(progress * last));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      animations.forEach((a) => a.cancel());
    };
  }, []);

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const { top, height } = el.getBoundingClientRect();
    scrollTo({ top: scrollY + top + ((height - innerHeight) * i) / last });
  };

  return (
    <div className="swipe" ref={ref} style={{ "--n": reels.length } as React.CSSProperties}>
      <div className="swipe-stage wrap">
        <div className="swipe-now">
          <h2>{copy.reelsTitle}</h2>
          <div className="swipe-window">
            <div className="swipe-track" data-track="up">
              {reels.map((r, i) => (
                <p key={r.title} aria-hidden={i !== active}><b>{r.label}</b><span>views on <strong>{r.title}</strong></span></p>
              ))}
            </div>
          </div>
        </div>
        <div className="phone">
          <div className="phone-screen">
            <div className="phone-track" data-track="up">
              {reels.map((r, i) => (
                <div className="phone-reel" key={r.title} aria-hidden={i !== active}>
                  <Shot src={r.image} alt={r.alt} sizes="340px" loading="eager" fetchPriority="low" />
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
              {i === 0 && <span className="swipe-pill" data-track="down" aria-hidden="true" />}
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
