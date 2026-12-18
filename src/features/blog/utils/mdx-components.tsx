import type { MDXComponents } from "mdx/types";

import HeadingAnchor from "@/features/blog/components/HeadingAnchor";
import LinkCard from "@/features/blog/components/LinkCard";
import CodeBlock from "@/features/blog/components/CodeBlock";
import {
  PostFigure,
  type PostFigureProps,
  PostGallery,
} from "@/features/blog/components/PostFigure";
import type { ViewerLocale } from "@/features/blog/constants/viewer";
import PostImage from "@/features/blog/components/PostImage";
import PostLink from "@/features/blog/components/PostLink";
import PostTable from "@/features/blog/components/PostTable";
import {
  headingId,
  nodeText,
  type PostHeading,
} from "@/features/blog/utils/headings";

// 소제목 앞 번호. 강조색으로 옅게 칠해 제목 글자와 구분한다.
const HeadingNumber = ({ number }: { number?: string }) =>
  number ? (
    <span className="mr-2 text-primary tabular-nums">{number}.</span>
  ) : null;

// MDX가 만드는 HTML 요소를 디자인 토큰으로 칠한다. 구분은 선 대신 여백과 card 표면으로 한다.
// 글 제목(h1)은 페이지가 meta.title로 그리므로 본문에서는 `##`부터 쓴다.
export const postComponents = (
  labels: {
    locale: ViewerLocale;
    copy: string;
    copied: string;
    imageCredit: string;
    publicDomain: string;
    copyLink: string;
    linkCopied: string;
  },
  headings: readonly PostHeading[],
): MDXComponents => {
  const numbers = new Map(
    headings.map((heading) => [heading.id, heading.number]),
  );
  return {
    // 글에서 직접 쓰는 컴포넌트.
    Figure: (props: PostFigureProps) => (
      <PostFigure {...props} labels={labels} />
    ),
    Gallery: PostGallery,
    LinkCard,
    // 목차가 가리키도록 id와 번호를 붙이고, 고정 헤더에 가리지 않게 위 여백을 둔다.
    h2: ({ children, ...props }) => {
      const id = headingId(nodeText(children));
      return (
        <h2
          id={id}
          className="group/heading mt-16 scroll-mt-28 font-display text-title-lg font-extrabold tracking-[-0.03em]"
          {...props}
        >
          <HeadingNumber number={numbers.get(id)} />
          {children}
          <HeadingAnchor
            id={id}
            label={labels.copyLink}
            copiedLabel={labels.linkCopied}
          />
        </h2>
      );
    },
    h3: ({ children, ...props }) => {
      const id = headingId(nodeText(children));
      return (
        <h3
          id={id}
          className="group/heading mt-12 scroll-mt-28 text-title-sm font-bold"
          {...props}
        >
          <HeadingNumber number={numbers.get(id)} />
          {children}
          <HeadingAnchor
            id={id}
            label={labels.copyLink}
            copiedLabel={labels.linkCopied}
          />
        </h3>
      );
    },
    p: (props) => <p className="mt-6" {...props} />,
    ul: (props) => (
      <ul
        className="mt-6 list-disc space-y-2 pl-6 marker:text-muted-foreground"
        {...props}
      />
    ),
    ol: (props) => (
      <ol
        className="mt-6 list-decimal space-y-2 pl-6 marker:text-muted-foreground"
        {...props}
      />
    ),
    li: (props) => (
      <li
        className="pl-1 [&.task-list-item]:-ml-6 [&.task-list-item]:list-none"
        {...props}
      />
    ),
    blockquote: (props) => (
      <blockquote
        className="mt-10 rounded-lg bg-card px-6 py-5 font-semibold text-card-foreground sm:px-8 sm:py-6 [&>p]:mt-0"
        {...props}
      />
    ),
    code: (props) => (
      <code
        className="rounded-xs bg-secondary px-1.5 py-0.5 font-mono text-small text-secondary-foreground"
        {...props}
      />
    ),
    pre: (props) => (
      <CodeBlock
        copyLabel={labels.copy}
        copiedLabel={labels.copied}
        {...props}
      />
    ),
    a: PostLink,
    strong: (props) => <strong className="font-bold" {...props} />,
    em: (props) => <em className="italic" {...props} />,
    del: (props) => (
      <del className="text-muted-foreground decoration-1" {...props} />
    ),
    h4: (props) => (
      <h4 className="mt-10 text-body-lg font-bold text-foreground" {...props} />
    ),
    // 구분선 대신 여백으로 단락을 끊는다.
    hr: () => <div aria-hidden="true" className="mt-16" />,
    table: PostTable,
    th: (props) => (
      <th
        className="border-b border-border px-4 py-3 font-semibold whitespace-nowrap"
        {...props}
      />
    ),
    td: (props) => (
      <td className="border-b border-border px-4 py-3 align-top" {...props} />
    ),
    img: PostImage,
    // 체크 목록(- [x])의 체크 상자. 읽기 전용이다.
    input: (props) => (
      <input
        {...props}
        disabled
        className="mr-2 size-4 translate-y-0.5 accent-primary"
      />
    ),
    // 각주 번호와 각주 목록.
    sup: (props) => (
      <sup className="ml-0.5 text-caption [&_a]:no-underline" {...props} />
    ),
    section: (props) => (
      <section
        className="mt-16 text-small text-muted-foreground [&_h2]:sr-only [&_ol]:mt-0"
        {...props}
      />
    ),
  };
};
