"use client";

import { Check, Link2 } from "lucide-react";

import { useCopyToClipboard } from "@/features/blog/hooks/use-copy-to-clipboard";

interface HeadingAnchorProps {
  id: string;
  label: string;
  copiedLabel: string;
}

// 소제목 옆 링크 버튼. 누르면 그 위치로 이동하고 주소(#소제목)를 클립보드에 복사한다.
// 마우스가 있는 기기에서는 소제목에 올렸을 때만 보이고, 터치 기기에서는 옅게 늘 보인다.
const HeadingAnchor = ({ id, label, copiedLabel }: HeadingAnchorProps) => {
  const { copied, copy } = useCopyToClipboard();

  // 클립보드 권한이 없으면 이동만 한다. 주소창의 주소를 직접 복사할 수 있다.
  const onClick = () => {
    window.history.replaceState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    void copy(`${window.location.origin}${window.location.pathname}#${id}`);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={copied ? copiedLabel : label}
      className="-my-2 ml-1 inline-grid size-11 place-items-center rounded-full align-middle text-muted-foreground/60 transition-opacity hover:text-foreground focus-visible:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ring [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/heading:opacity-100"
    >
      {copied ? (
        <Check aria-hidden="true" className="size-4 text-primary" />
      ) : (
        <Link2 aria-hidden="true" className="size-4" />
      )}
      <span aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
};

export default HeadingAnchor;
