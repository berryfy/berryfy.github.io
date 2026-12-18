import { ArrowUpRight, Globe } from "lucide-react";
import Link from "next/link";

import PreviewImage from "@/features/blog/components/PreviewImage";
import { resolveLinkPreview } from "@/features/blog/utils/link-preview";

interface LinkCardProps {
  /** 외부 주소(https://…) 또는 우리 블로그 글 주소(/ko/blog/<slug>/). */
  url: string;
  /** 저장된 제목 대신 쓸 제목. */
  title?: string;
  /** 저장된 설명 대신 쓸 설명. */
  description?: string;
}

const cardClassName =
  "group/card my-8 flex h-28 overflow-hidden rounded-lg bg-card outline-none transition-[background-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

// 링크를 OG 카드로 보여 준다. 높이는 화면과 내용에 상관없이 112px로 같고,
// 제목·설명은 한 줄로 줄인다. 외부 정보가 아직 없으면 주소만 있는 카드로 대신하고,
// 아직 발행되지 않은 우리 글이면 카드를 그리지 않는다.
const LinkCard = async ({ url, title, description }: LinkCardProps) => {
  const preview = await resolveLinkPreview(url);
  const internal = !/^https?:\/\//.test(url);
  if (internal && !preview) return null;
  const host = internal ? "" : new URL(url).hostname.replace(/^www\./, "");
  const heading = title ?? preview?.title ?? host;
  // 제목을 되풀이할 뿐인 설명(예: "Core Loops")은 숨긴다.
  const stored = preview?.description;
  const summary =
    description ??
    (stored && !heading.toLowerCase().includes(stored.toLowerCase())
      ? stored
      : undefined);

  const body = (
    <>
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-4 py-3 sm:px-5">
        <span className="truncate font-semibold text-foreground">
          {heading}
        </span>
        {summary ? (
          <span className="truncate text-small text-muted-foreground">
            {summary}
          </span>
        ) : null}
        <span className="mt-0.5 flex items-center gap-1.5 text-small text-muted-foreground">
          <Globe aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{preview?.siteName ?? host}</span>
          {internal ? null : (
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 shrink-0 transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 motion-reduce:transition-none"
            />
          )}
        </span>
      </span>
      {preview ? (
        <PreviewImage
          preview={preview}
          sizes="(min-width: 640px) 208px, 112px"
          className="h-full w-28 shrink-0 sm:w-52"
          wordmarkClassName="text-title-sm"
        />
      ) : null}
    </>
  );

  return internal ? (
    <Link href={url} className={cardClassName}>
      {body}
    </Link>
  ) : (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClassName}
    >
      {body}
    </a>
  );
};

export default LinkCard;
