import Image, { type ImageProps } from "next/image";
import ImageCredit from "@/features/blog/components/ImageCredit";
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
    <ImageCredit aiNotice={aiImageNotice[locale]} />
  </figure>
);
export default AiImage;
