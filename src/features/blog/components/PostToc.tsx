"use client";

import { TableOfContents } from "lucide-react";
import { useEffect, useState } from "react";

import type { PostHeading } from "@/features/blog/utils/headings";
import { cn } from "@/lib/utils";

// 넓은 화면에서 본문 옆에 고정하는 목차. 평소에는 `##`만 보이고,
// 지금 읽는 절의 `###`만 펼친다. 읽는 위치는 글자 굵기와 밝기로 표시한다(선·강조색 없음).
const PostToc = ({
  headings,
  label,
}: {
  headings: readonly PostHeading[];
  label: string;
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);
    // 고정 헤더 아래 기준선(화면 위에서 약 30%)을 지난 마지막 소제목을 현재 위치로 본다.
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= line) current = element.id;
        else break;
      }
      setActiveId(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  // 현재 위치가 속한 `##` 절.
  const activeIndex = headings.findIndex((heading) => heading.id === activeId);
  let activeSection: string | null = null;
  for (let index = activeIndex; index >= 0; index -= 1) {
    if (headings[index].level === 2) {
      activeSection = headings[index].id;
      break;
    }
  }

  // 각 소제목이 속한 `##` 절을 미리 계산해, 현재 절의 `###`만 남긴다.
  const sectionOf = headings.map((_, index) => {
    for (let at = index; at >= 0; at -= 1) {
      if (headings[at].level === 2) return headings[at].id;
    }
    return null;
  });
  const items = headings.filter(
    (heading, index) =>
      heading.level === 2 || sectionOf[index] === activeSection,
  );

  return (
    <nav aria-labelledby="post-toc-title" className="sticky top-28">
      <p
        id="post-toc-title"
        className="flex items-center gap-1.5 font-mono text-caption text-muted-foreground"
      >
        <TableOfContents aria-hidden="true" className="size-3.5" />
        {label}
      </p>
      <ul className="mt-3">
        {items.map((heading) => {
          const current =
            heading.id === activeId ||
            (heading.level === 2 && heading.id === activeSection);
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={heading.id === activeId ? "location" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-xs py-1 text-small text-pretty text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60",
                  heading.level === 3 && "min-h-9 pl-4",
                  current && "font-semibold text-foreground",
                )}
              >
                <span className="mr-2 shrink-0 text-muted-foreground/70 tabular-nums">
                  {heading.number}.
                </span>
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default PostToc;
