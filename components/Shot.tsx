import Image from "next/image";
import type { CSSProperties } from "react";
import { ratio } from "@/data/image-sizes";

/** Shows a whole photo inside a box of any shape. A soft, blurred copy fills whatever space is left. */
export default function Shot({ src, alt, sizes, loading = "lazy", fetchPriority }: { src: string; alt: string; sizes: string; loading?: "lazy" | "eager"; fetchPriority?: "low" }) {
  return (
    <span className="shot" style={{ "--ar": ratio(src) } as CSSProperties}>
      <span className="shot-back"><Image src={src} alt="" fill sizes="32px" loading={loading} fetchPriority={fetchPriority} /></span>
      <span className="shot-photo"><Image src={src} alt={alt} fill sizes={sizes} quality={88} loading={loading} fetchPriority={fetchPriority} /></span>
    </span>
  );
}
