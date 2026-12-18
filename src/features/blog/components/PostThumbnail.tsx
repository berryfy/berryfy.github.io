import Image from "next/image";

import Wordmark from "@/components/atoms/Wordmark";
import type { PostCover } from "@/features/blog/types/blog";
import { cn } from "@/lib/utils";

interface PostThumbnailProps {
  cover?: PostCover;
  alt?: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}

// 1200×630 비율의 썸네일 자리. 이미지가 없으면 글자 로고를 놓은 기본 썸네일을 보여 준다.
const PostThumbnail = ({
  cover,
  alt = "",
  sizes,
  preload,
  className,
}: PostThumbnailProps) => (
  <div
    className={cn(
      "relative aspect-[1200/630] overflow-hidden bg-secondary",
      className,
    )}
  >
    {cover ? (
      <Image
        src={cover.src}
        alt={alt}
        width={cover.width}
        height={cover.height}
        sizes={sizes}
        preload={preload}
        className="size-full object-cover"
      />
    ) : (
      <div aria-hidden="true" className="grid size-full place-items-center">
        <Wordmark className="text-title-lg text-muted-foreground" />
      </div>
    )}
  </div>
);

export default PostThumbnail;
