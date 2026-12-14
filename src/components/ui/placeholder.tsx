import type { ImageSlot } from "@/content/profile";

/**
 * Stand-in for an image that doesn't exist yet. Swap for next/image once the
 * file is in /public.
 */
export function Placeholder({ image, className = "" }: { image: ImageSlot; className?: string }) {
  return (
    <div
      role="img"
      aria-label={image.alt}
      style={{ aspectRatio: image.ratio }}
      className={`relative flex w-full items-end overflow-hidden border border-dashed border-line bg-surface ${className}`}
    >
      <svg aria-hidden="true" className="absolute inset-0 size-full text-line" preserveAspectRatio="none">
        <line x1="0" y1="100%" x2="100%" y2="0" stroke="currentColor" strokeWidth="1" />
      </svg>
      <div className="trace-label relative m-3 space-y-0.5 text-muted">
        <p>{image.slot}</p>
        <p>{image.ratio.replace(/\s/g, "")}</p>
        <p className="break-all">/public{image.src}</p>
      </div>
    </div>
  );
}
