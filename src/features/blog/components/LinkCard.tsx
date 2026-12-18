import { ArrowUpRight, Globe } from "lucide-react";
import Image from "next/image";

import linkCards from "@/content/link-cards.json";

interface LinkCardData {
  title: string;
  description: string;
  siteName: string;
  image: { src: string; width: number; height: number } | null;
}

interface LinkCardProps {
  url: string;
  /** 저장된 OG 제목 대신 쓸 제목. */
  title?: string;
  /** 저장된 OG 설명 대신 쓸 설명. */
  description?: string;
}

const cards: Record<string, LinkCardData | undefined> = linkCards;

// 본문 외부 링크를 OG 카드로 보여 준다. 높이는 화면과 내용에 상관없이 112px로 같고,
// 제목·설명은 한 줄로 줄인다. 정보와 이미지는 `scripts/fetch-link-cards.mjs`가
// 미리 저장해 둔 것만 쓰고, 아직 없으면 주소만 있는 카드로 대신한다.
const LinkCard = ({ url, title, description }: LinkCardProps) => {
  const card = cards[url];
  const host = new URL(url).hostname.replace(/^www\./, "");
  const heading = title ?? card?.title ?? host;
  // 제목을 되풀이할 뿐인 설명(예: "Core Loops")은 숨긴다.
  const stored = card?.description;
  const summary =
    description ??
    (stored && !heading.toLowerCase().includes(stored.toLowerCase())
      ? stored
      : undefined);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group/card my-8 flex h-28 overflow-hidden rounded-lg bg-card transition-[background-color,translate] duration-200 outline-none hover:-translate-y-0.5 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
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
          <span className="truncate">{card?.siteName ?? host}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-3.5 shrink-0 transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 motion-reduce:transition-none"
          />
        </span>
      </span>
      {card?.image ? (
        <span className="relative h-full w-28 shrink-0 overflow-hidden bg-secondary sm:w-52">
          <Image
            src={card.image.src}
            alt=""
            width={card.image.width}
            height={card.image.height}
            sizes="(min-width: 640px) 208px, 112px"
            className="absolute inset-0 size-full object-cover"
          />
        </span>
      ) : null}
    </a>
  );
};

export default LinkCard;
