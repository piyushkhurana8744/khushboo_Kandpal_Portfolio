"use client";

import { useState } from "react";
import { expertise } from "@/data/portfolio";

/** Seven tall panels; the open one takes the space. */
export default function Expertise() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="fold">
      {expertise.map((e, i) => (
        <li key={e.name} className={i === open ? "is-open" : undefined} onMouseEnter={() => matchMedia("(hover: hover)").matches && setOpen(i)}>
          <h3><button type="button" aria-expanded={i === open} aria-controls={`fold-${i}`} onClick={() => setOpen(i)}>{e.name}</button></h3>
          <div id={`fold-${i}`} className="fold-body" inert={i !== open}>
            <p>{e.text}</p>
            <ul className="tags">{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
