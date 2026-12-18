"use client";

import { cn } from "@/lib/utils";
import CoverImage from "@/features/blog/components/CoverImage";
import { useEffect, useRef } from "react";

import type { PostCover } from "@/features/blog/types/blog";

const PostHero = ({ cover, alt }: { cover: PostCover; alt: string }) => {
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = frame.current;
    const artwork = layer.current;
    if (!viewport || !artwork) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const { top, height } = viewport.getBoundingClientRect();
      if (top + height <= 0) return;
      // Offset 70% of the scroll once the cover reaches the top edge.
      const distance = Math.min(height, Math.max(0, -top));
      artwork.style.transform = `translateY(${distance * 0.7}px)`;
      artwork.style.opacity = String(1 - (distance / height) ** 2);
    };
    const sync = () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (motion.matches) {
        artwork.style.removeProperty("transform");
        artwork.style.removeProperty("opacity");
        return;
      }
      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
    };
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={frame}
      className="relative h-[min(52.5vw,50svh,32rem)] overflow-hidden mask-b-from-55% mask-b-to-100%"
    >
      <div ref={layer} className="absolute inset-0 bg-cobalt-950">
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 scale-110 bg-cover bg-center opacity-20 blur-3xl",
            cover.lightSrc && "hidden dark:block",
          )}
          style={{ backgroundImage: `url("${cover.src}")` }}
        />
        {cover.lightSrc && (
          <div
            aria-hidden="true"
            className="absolute inset-0 scale-110 bg-cover bg-center opacity-20 blur-3xl dark:hidden"
            style={{ backgroundImage: `url("${cover.lightSrc}")` }}
          />
        )}
        <CoverImage
          cover={cover}
          alt={alt}
          preload
          sizes="100vw"
          className="relative mx-auto h-full w-auto max-w-full mask-x-from-92% mask-x-to-100% object-contain"
        />
      </div>
    </div>
  );
};

export default PostHero;
