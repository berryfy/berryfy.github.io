import type { ImageProps } from "next/image";

import ImageCaption from "@/features/blog/components/ImageCaption";
import ImageCredit from "@/features/blog/components/ImageCredit";
import ZoomableImage from "@/features/blog/components/ZoomableImage";
import { aiImageNotice } from "@/features/blog/constants/ai-image";
import { viewerLocale } from "@/features/blog/constants/viewer";

const AiImage = ({
  locale,
  caption,
  lightSrc,
  ...props
}: ImageProps & {
  lightSrc?: string;
  caption?: string;
  locale: keyof typeof aiImageNotice;
}) => {
  const renderImage = (src: string) => (
    <ZoomableImage
      src={src}
      alt={props.alt}
      width={Number(props.width)}
      height={Number(props.height)}
      caption={caption}
      locale={viewerLocale(locale)}
    />
  );
  return (
    <figure className="mt-8">
      <div className="relative">
        {lightSrc ? (
          <>
            <div className="hidden dark:block">
              {renderImage(String(props.src))}
            </div>
            <div className="dark:hidden">{renderImage(lightSrc)}</div>
          </>
        ) : (
          renderImage(String(props.src))
        )}
        <ImageCredit aiNotice={aiImageNotice[locale]} />
      </div>
      {caption && <ImageCaption>{caption}</ImageCaption>}
    </figure>
  );
};
export default AiImage;
