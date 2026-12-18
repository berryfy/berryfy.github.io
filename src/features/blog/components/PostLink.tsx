import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

import PreviewImage from "@/features/blog/components/PreviewImage";
import {
  type LinkPreview,
  resolveLinkPreview,
} from "@/features/blog/utils/link-preview";

const linkClassName =
  "rounded-xs font-semibold text-link underline underline-offset-[0.2em] outline-none focus-visible:ring-3 focus-visible:ring-ring/60";

// 문장 속 링크에 마우스를 올리거나 키보드로 옮겨 가면 아래에 작은 OG 카드를 띄운다.
// 링크 글자가 이미 이름을 알려 주므로 카드는 화면 읽기 프로그램에서 숨긴다.
// 마우스가 없는 기기에서는 띄우지 않는다(누르면 바로 이동).
const PreviewPopover = ({ preview }: { preview: LinkPreview }) => (
  <span
    aria-hidden="true"
    className="pointer-events-none invisible absolute top-full left-0 z-30 block w-80 max-w-[80vw] pt-2 opacity-0 transition-[opacity,visibility] delay-150 duration-150 group-has-focus-visible/link:visible group-has-focus-visible/link:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:group-hover/link:pointer-events-auto [@media(hover:hover)]:group-hover/link:visible [@media(hover:hover)]:group-hover/link:opacity-100"
  >
    <span className="block overflow-hidden rounded-lg bg-popover text-left font-normal text-popover-foreground no-underline shadow-raised">
      <PreviewImage
        preview={preview}
        sizes="320px"
        className="aspect-[1.91/1] w-full"
        wordmarkClassName="text-title-md"
      />
      <span className="flex flex-col gap-1 p-4">
        <span className="line-clamp-2 font-semibold">{preview.title}</span>
        {preview.description ? (
          <span className="line-clamp-2 text-small text-muted-foreground">
            {preview.description}
          </span>
        ) : null}
        <span className="text-small text-muted-foreground">
          {preview.siteName}
        </span>
      </span>
    </span>
  </span>
);

// 본문 링크. 외부 주소는 새 탭으로 연다. 카드 정보가 있는 링크(우리 글, 저장된 외부 링크)는
// 마우스를 올리면 미리보기 카드를 보여 준다.
const PostLink = async ({ href = "", children }: ComponentProps<"a">) => {
  const external = /^https?:\/\//.test(href);
  const preview = await resolveLinkPreview(href);

  const link = external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClassName}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="ml-0.5 inline size-[0.9em] align-[-0.1em]"
      />
    </a>
  ) : (
    <Link href={href} className={linkClassName}>
      {children}
    </Link>
  );

  return preview ? (
    <span className="group/link relative inline">
      {link}
      <PreviewPopover preview={preview} />
    </span>
  ) : (
    link
  );
};

export default PostLink;
