import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// 본문 이미지 아래 가운데 정렬 캡션.
const ImageCaption = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <figcaption
    className={cn(
      "mt-3 text-center text-small text-muted-foreground",
      className,
    )}
  >
    {children}
  </figcaption>
);

export default ImageCaption;
