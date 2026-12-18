import type { ImageProps } from "next/image";

import FigureFrame from "@/features/blog/components/FigureFrame";
import ImageCredit from "@/features/blog/components/ImageCredit";
import { aiImageNotice } from "@/features/blog/constants/ai-image";
import { viewerLocale } from "@/features/blog/constants/viewer";

// AI로 만든 본문 그림. 오른쪽 아래에 AI 안내 표시를 붙인다.
const AiImage = ({
  locale,
  caption,
  lightSrc,
  ...props
}: ImageProps & {
  lightSrc?: string;
  caption?: string;
  locale: keyof typeof aiImageNotice;
}) => (
  <FigureFrame
    src={String(props.src)}
    lightSrc={lightSrc}
    alt={props.alt}
    width={Number(props.width)}
    height={Number(props.height)}
    caption={caption}
    locale={viewerLocale(locale)}
    badge={<ImageCredit aiNotice={aiImageNotice[locale]} />}
  />
);

export default AiImage;
