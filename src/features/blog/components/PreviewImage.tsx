import Image from "next/image";

import Wordmark from "@/components/atoms/Wordmark";
import type { LinkPreview } from "@/features/blog/utils/link-preview";
import { cn } from "@/lib/utils";

interface PreviewImageProps {
  preview: LinkPreview;
  sizes: string;
  className?: string;
  wordmarkClassName?: string;
}

// 링크 카드·미리보기의 이미지 칸. 표지가 아직 없는 우리 글은 목록 카드와 같은
// 글자 로고 썸네일로 채운다. 문단 안에도 들어가므로 span만 쓴다.
const PreviewImage = ({
  preview,
  sizes,
  className,
  wordmarkClassName,
}: PreviewImageProps) => {
  if (!preview.image && !preview.internal) return null;
  return (
    <span
      className={cn("relative block overflow-hidden bg-secondary", className)}
    >
      {preview.image ? (
        <Image
          src={preview.image.src}
          alt=""
          width={preview.image.width}
          height={preview.image.height}
          sizes={sizes}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center"
        >
          <Wordmark
            className={cn("text-muted-foreground", wordmarkClassName)}
          />
        </span>
      )}
    </span>
  );
};

export default PreviewImage;
