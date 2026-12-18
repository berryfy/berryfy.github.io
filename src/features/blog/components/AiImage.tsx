import Image, { type ImageProps } from "next/image";
import ImageCredit from "@/features/blog/components/ImageCredit";
import { aiImageNotice } from "@/features/blog/constants/ai-image";

const AiImage = ({
  locale,
  caption,
  ...props
}: ImageProps & { caption?: string; locale: keyof typeof aiImageNotice }) => (
  <figure className="mt-8">
    <div className="relative">
      <Image
        {...props}
        alt={props.alt}
        unoptimized
        className="h-auto w-full rounded-lg"
      />
      <ImageCredit aiNotice={aiImageNotice[locale]} />
    </div>
    {caption && (
      <figcaption className="mt-3 text-center text-small text-muted-foreground">
        {caption}
      </figcaption>
    )}
  </figure>
);
export default AiImage;
