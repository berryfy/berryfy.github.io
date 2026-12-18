import type { ReactNode } from "react";

import ImageCaption from "@/features/blog/components/ImageCaption";
import ZoomableImage from "@/features/blog/components/ZoomableImage";
import type { ViewerLocale } from "@/features/blog/constants/viewer";

interface FigureFrameProps {
  src: string;
  /** 밝은 테마용 이미지. 있으면 테마에 따라 둘 중 하나만 보인다. */
  lightSrc?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  locale: ViewerLocale;
  /** 이미지 오른쪽 아래에 겹쳐 놓을 표시(출처, AI 안내). */
  badge?: ReactNode;
}

// 본문 그림의 공통 틀: 누르면 크게 보는 이미지, 겹쳐 놓는 표시, 가운데 정렬 캡션.
const FigureFrame = ({
  src,
  lightSrc,
  alt,
  width,
  height,
  caption,
  locale,
  badge,
}: FigureFrameProps) => {
  const image = (source: string) => (
    <ZoomableImage
      src={source}
      alt={alt}
      width={width}
      height={height}
      caption={caption}
      locale={locale}
    />
  );
  return (
    <figure className="mt-8">
      <div className="relative">
        {lightSrc ? (
          <>
            <div className="hidden dark:block">{image(src)}</div>
            <div className="dark:hidden">{image(lightSrc)}</div>
          </>
        ) : (
          image(src)
        )}
        {badge}
      </div>
      {caption ? <ImageCaption>{caption}</ImageCaption> : null}
    </figure>
  );
};

export default FigureFrame;
