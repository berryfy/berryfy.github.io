import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

// 본문 링크. 외부 주소는 새 탭으로 연다.
const PostLink = ({ href = "", children }: ComponentProps<"a">) => {
  const className =
    "rounded-xs font-semibold text-link underline underline-offset-[0.2em] outline-none focus-visible:ring-3 focus-visible:ring-ring/60";

  return /^https?:\/\//.test(href) ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="ml-0.5 inline size-[0.9em] align-[-0.1em]"
      />
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
};

export default PostLink;
