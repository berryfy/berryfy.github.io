import Image from "next/image";

import type { PostCover } from "@/features/blog/types/blog";
import { cn } from "@/lib/utils";

interface CoverImageProps {
  cover: PostCover;
  alt: string;
  sizes: string;
  className: string;
  preload?: boolean;
}

const CoverImage = ({
  cover,
  alt,
  sizes,
  className,
  preload,
}: CoverImageProps) => {
  const shared = { width: cover.width, height: cover.height, sizes };
  // Hidden lazy images defer the inactive theme until it is selected.
  if (cover.lightSrc) {
    const priority = preload ? "high" : "auto";
    return (
      <>
        <Image
          {...shared}
          alt={alt}
          src={cover.src}
          fetchPriority={priority}
          className={cn(className, "hidden dark:block")}
        />
        <Image
          {...shared}
          alt={alt}
          src={cover.lightSrc}
          fetchPriority={priority}
          className={cn(className, "dark:hidden")}
        />
      </>
    );
  }
  return (
    <Image
      {...shared}
      alt={alt}
      src={cover.src}
      preload={preload}
      className={className}
    />
  );
};

export default CoverImage;
