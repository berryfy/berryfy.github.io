import type { ComponentProps } from "react";

// 본문 이미지. 크기를 모르는 Markdown 이미지라 next/image 대신 지연 로딩 img를 쓴다(정적 export는 이미지 최적화가 없다).
const PostImage = ({ alt = "", ...props }: ComponentProps<"img">) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={alt}
    loading="lazy"
    decoding="async"
    className="mt-8 h-auto w-full rounded-lg bg-secondary"
    {...props}
  />
);

export default PostImage;
