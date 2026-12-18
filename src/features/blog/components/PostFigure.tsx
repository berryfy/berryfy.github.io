import type { ReactNode } from "react";

import ImageCredit from "@/features/blog/components/ImageCredit";
import ZoomableImage from "@/features/blog/components/ZoomableImage";
import type { ViewerLocale } from "@/features/blog/constants/viewer";
import type { PostCoverCredit } from "@/features/blog/types/blog";

export interface PostFigureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  credit?: PostCoverCredit;
}

interface PostFigureLabels {
  locale: ViewerLocale;
  imageCredit: string;
  publicDomain: string;
}

// 본문 이미지와 가운데 정렬 캡션. MDX에서 `<Figure src alt width height caption />`로 쓴다.
// 누르면 크게 보는 뷰어가 열린다. 크기를 받아 자리를 미리 잡는다.
export const PostFigure = ({
  src,
  alt,
  width,
  height,
  caption,
  credit,
  labels,
}: PostFigureProps & { labels: PostFigureLabels }) => (
  <figure className="mt-8">
    <div className="relative">
      <ZoomableImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        caption={caption}
        locale={labels.locale}
      />
      {credit ? (
        <ImageCredit
          credit={credit}
          label={labels.imageCredit}
          publicDomain={labels.publicDomain}
        />
      ) : null}
    </div>
    {caption ? (
      <figcaption className="mt-3 text-center text-small text-muted-foreground">
        {caption}
      </figcaption>
    ) : null}
  </figure>
);

export const PostGallery = ({
  children,
  columns = 3,
}: {
  children: ReactNode;
  columns?: 3 | 4;
}) => (
  <div
    className={`mt-8 grid gap-3 sm:gap-4 [&>figure]:mt-0 ${columns === 4 ? "grid-cols-2 sm:grid-cols-4 [&_[role=tooltip]]:max-w-32" : "grid-cols-3"}`}
  >
    {children}
  </div>
);
