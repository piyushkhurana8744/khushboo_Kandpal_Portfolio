import type { CSSProperties } from "react";

/** A hundred little creators, popping in one after another. */
export default function Crowd() {
  return <div className="crowd" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</div>;
}
