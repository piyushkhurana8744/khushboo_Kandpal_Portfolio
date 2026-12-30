"use client";

import { useEffect, useState } from "react";

const links = [["about", "About"], ["reels", "Reels"], ["experience", "Work"], ["campaigns", "Clients"], ["strategy", "Strategy"], ["contact", "Contact"]];

/** The menu. Marks the section being read, which is the last one whose top has passed the upper part of the screen. */
export default function Nav() {
  const [now, setNow] = useState("");

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setNow(links.findLast(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * 0.4)?.[0] ?? "");
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  return (
    <nav className="nav" aria-label="Main">
      {links.map(([id, label]) => <a key={id} href={`#${id}`} className={id === "about" ? "nav-wide" : undefined} aria-current={now === id ? "true" : undefined}>{label}</a>)}
    </nav>
  );
}
