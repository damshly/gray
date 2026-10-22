import Image from "next/image";
import { ReactNode } from "react";

interface ImagePlateProps {
  src: string;
  alt: string;
  /** Aspect ratio of the frame, e.g. "4/3" or "16/9". */
  ratio?: string;
  /** Engraved caption strip under the image. */
  caption?: ReactNode;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Brass corner marks that make the frame read as a mounted plate. */
  cornerMarks?: boolean;
  /** Caption strip and frame colourway. */
  tone?: "light" | "dark";
}

/**
 * Photography in a hairline frame with an engraved caption strip — the
 * identity's only way of showing work. No rounded blobs, no floating card.
 */
export function ImagePlate({
  src,
  alt,
  ratio = "4/3",
  caption,
  className = "",
  imageClassName = "",
  sizes = "(max-width: 1024px) 100vw, 45vw",
  priority = false,
  cornerMarks = true,
  tone = "light",
}: ImagePlateProps) {
  const frameTone =
    tone === "dark" ? "border-white/15 bg-cobalt-900" : "border-rule bg-porcelain-bright";

  return (
    <figure className={`relative ${className}`}>
      <div className="relative">
        <div
          className={`relative w-full overflow-hidden rounded-[4px] border ${frameTone}`}
          style={{ aspectRatio: ratio }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] ${imageClassName}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cobalt-950/45 via-transparent to-transparent"
          />
        </div>

        {cornerMarks && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l border-t border-brass-400/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r border-t border-brass-400/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b border-l border-brass-400/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b border-r border-brass-400/70"
            />
          </>
        )}
      </div>

      {caption && (
        <figcaption
          className={`flex items-center gap-3 border-t px-4 py-3 ${
            tone === "dark"
              ? "border-white/15 bg-cobalt-800 text-cobalt-100"
              : "border-rule bg-porcelain-bright text-ink-muted"
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default ImagePlate;
