"use client";

import Image, { type ImageProps } from "next/image";
import { aiImageNotice } from "@/features/blog/constants/ai-image";

const AiImage = ({
  locale,
  ...props
}: ImageProps & { locale: keyof typeof aiImageNotice }) => (
  <figure className="relative mt-8">
    <Image
      {...props}
      alt={props.alt}
      unoptimized
      className="h-auto w-full rounded-lg"
    />
    <div className="group absolute right-2 bottom-2">
      <button
        type="button"
        aria-label={aiImageNotice[locale]}
        onClick={(event) => event.currentTarget.focus()}
        onKeyDown={(event) => {
          if (event.key === "Escape") event.currentTarget.blur();
        }}
        className="grid size-11 place-items-center rounded-full bg-background/80 text-small font-bold text-foreground backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-ring"
      >
        AI
      </button>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-full mb-1 w-max max-w-60 rounded-md bg-popover px-3 py-2 text-caption text-popover-foreground opacity-0 shadow-overlay transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
      >
        {aiImageNotice[locale]}
      </span>
    </div>
  </figure>
);
export default AiImage;
