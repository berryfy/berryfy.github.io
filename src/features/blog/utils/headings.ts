import { Children, isValidElement, type ReactNode } from "react";

export interface PostHeading {
  id: string;
  text: string;
  level: 2 | 3;
  // 본문·목차에 함께 붙는 번호. `##`는 "1", `###`는 "1.1".
  number: string;
}

// 소제목 글자로 앵커 id를 만든다. 한글·일본어·중국어도 그대로 남긴다.
export const headingId = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");

// MDX가 넘긴 children(인라인 코드·링크 포함)에서 글자만 모은다.
export const nodeText = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) =>
      typeof child === "string" || typeof child === "number"
        ? String(child)
        : isValidElement<{ children?: ReactNode }>(child)
          ? nodeText(child.props.children)
          : "",
    )
    .join("");

// 원문에서 `##`·`###` 소제목을 뽑고 번호를 매긴다. 코드 블록 안의 줄은 건너뛴다.
export const extractHeadings = (source: string): PostHeading[] => {
  let major = 0;
  let minor = 0;
  return [
    ...source
      .replace(/```[\s\S]*?```/g, "")
      .matchAll(/^(#{2,3})\s+(.+?)\s*$/gm),
  ].map(([, marks, raw]) => {
    const text = raw
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[`*_]/g, "");
    const level = marks.length as 2 | 3;
    if (level === 2) {
      major += 1;
      minor = 0;
    } else {
      minor += 1;
    }
    const number = level === 2 ? `${major}` : `${major}.${minor}`;
    return { id: headingId(text), text, level, number };
  });
};
