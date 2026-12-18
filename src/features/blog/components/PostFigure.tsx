import type { ReactNode } from "react";

import FigureFrame from "@/features/blog/components/FigureFrame";
import ImageCredit from "@/features/blog/components/ImageCredit";
import type { ViewerLocale } from "@/features/blog/constants/viewer";
import type { PostCoverCredit } from "@/features/blog/types/blog";

export interface PostFigureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  lightSrc?: string;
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
  credit,
  labels,
  ...image
}: PostFigureProps & { labels: PostFigureLabels }) => (
  <FigureFrame
    {...image}
    locale={labels.locale}
    badge={
      credit ? (
        <ImageCredit
          credit={credit}
          label={labels.imageCredit}
          publicDomain={labels.publicDomain}
        />
      ) : null
    }
  />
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
