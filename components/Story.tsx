"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Crowd from "@/components/Crowd";
import Shot from "@/components/Shot";
import { ratio } from "@/data/image-sizes";
import { copy, type Job } from "@/data/portfolio";

const shape = (src: string) => ({ "--ar": ratio(src) }) as CSSProperties;
const out = { target: "_blank", rel: "noreferrer" } as const;

/**
 * Phones only: a job told as an Instagram Story. Swipe or tap to move, hold to pause.
 * The active progress bar is the timer, so the story only runs while it is on screen, and never with reduced motion.
 */
export default function Story({ job }: { job: Job }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.intersectionRatio >= 0.6);
      if (e.isIntersecting) setSeen(true);
    }, { threshold: [0, 0.6] });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const go = (to: number) => {
    const el = track.current;
    if (el && to >= 0 && to < el.children.length) el.scrollTo({ left: to * el.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  const covers = job.covers ?? [];
  const firstCover = job.spotlight ? 2 : 1;
  const [full, short] = job.company.match(/^(.*) \((.*)\)$/)?.slice(1) ?? ["", job.company];
  // Only load pictures near the current page, and only once the story has been reached.
  const loading = (page: number) => (seen && Math.abs(page - active) < 3 ? "eager" : "lazy");

  const pages: { key: string; className: string; body: ReactNode }[] = [
    {
      key: "open", className: "story-open", body: (
        <>
          <div className="story-fan" aria-hidden="true">
            {covers.slice(0, 3).map((c) => <span key={c.image} style={shape(c.image)}><Image src={c.image} alt="" fill sizes="48vw" quality={88} loading={loading(0)} /></span>)}
          </div>
          <div className="story-text">
            <h3>{short}</h3>
            <p className="story-role">{full && <>{full}<br /></>}{job.role}</p>
            <p>{job.intro}</p>
          </div>
        </>
      ),
    },
    ...(job.spotlight ? [{
      key: "spotlight", className: "story-spot", body: (
        <>
          <h4>{job.spotlight.title}</h4>
          <dl>{job.spotlight.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
          <Crowd />
          <p>{job.spotlight.text}</p>
        </>
      ),
    }] : []),
    ...covers.map((c, i) => ({
      key: c.image, className: job.smallPhotos ? "story-framed" : "story-photo", body: (
        <>
          {!job.smallPhotos && <div className="story-back"><Image src={c.image} alt="" fill sizes="32px" loading={loading(i + firstCover)} /></div>}
          <div className="story-pic"><div style={shape(c.image)}><Image src={c.image} alt={c.alt} fill sizes={job.smallPhotos ? "76vw" : "92vw"} quality={88} loading={loading(i + firstCover)} /></div></div>
          <div className="story-text">
            {c.views && <p className="story-views"><b>{c.views}</b> views</p>}
            <p className={c.views ? "story-title" : "story-title is-big"}>{c.title}</p>
            {c.href && <a className="btn" href={c.href} {...out}>{copy.storyWatch}<span className="sr"> {c.title}</span></a>}
          </div>
        </>
      ),
    })),
    ...(job.stats ? [{ key: "stats", className: "story-stats", body: <dl>{job.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl> }] : []),
    ...(job.steps ? [{ key: "steps", className: "story-steps", body: <ol>{job.steps.map((s) => <li key={s.name}><strong>{s.name}</strong>{s.text}</li>)}</ol> }] : []),
  ];

  return (
    <div
      ref={root} className="story" role="region" aria-roledescription="carousel" aria-label={job.company}
      data-run={visible && !held && !paused ? "" : undefined}
    >
      <div className="story-top">
        <div className="story-bars" aria-hidden="true">
          {pages.map((p, i) => <i key={p.key} className={i < active ? "is-done" : i === active ? "is-now" : ""}><b onAnimationEnd={() => go(i + 1)} /></i>)}
        </div>
        <span className="story-face" aria-hidden="true"><i>{short[0]}</i></span>
        <p><b>{short}</b>{job.dates}</p>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? copy.storyPlay : copy.storyPause}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paused ? "M7 4v16l13-8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} /></svg>
        </button>
      </div>
      <ul
        ref={track} className="story-track" tabIndex={0}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / (e.currentTarget.clientWidth || 1)))}
        onPointerDown={() => setHeld(true)} onPointerUp={() => setHeld(false)} onPointerCancel={() => setHeld(false)} onPointerLeave={() => setHeld(false)}
        onContextMenu={(e) => { if (!(e.target as Element).closest("a")) e.preventDefault(); }}
        onClick={(e) => { if (!(e.target as Element).closest("a")) go(active + (e.clientX < innerWidth * 0.33 ? -1 : 1)); }}
      >
        {pages.map((p) => <li key={p.key} className={p.className}><div className="story-page">{p.body}</div></li>)}
      </ul>
    </div>
  );
}
