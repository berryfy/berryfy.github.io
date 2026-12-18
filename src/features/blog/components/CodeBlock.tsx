import { Code } from "lucide-react";
import { isValidElement, type ComponentProps } from "react";

import CopyCodeButton from "@/features/blog/components/CopyCodeButton";
import { nodeText } from "@/features/blog/utils/headings";

interface CodeBlockProps extends ComponentProps<"pre"> {
  copyLabel: string;
  copiedLabel: string;
}

// MDX의 ```언어 코드 블록. 위 줄에 언어 이름과 복사 버튼을 둔다.
const CodeBlock = ({
  children,
  copyLabel,
  copiedLabel,
  ...props
}: CodeBlockProps) => {
  const className = isValidElement<{ className?: string }>(children)
    ? children.props.className
    : undefined;
  const language = className?.replace(/^language-/, "");

  return (
    <figure className="mt-8 rounded-lg bg-card">
      <figcaption className="flex items-center justify-between gap-3 pt-1 pr-1 pl-5 font-mono text-caption text-muted-foreground sm:pl-6">
        <span className="flex items-center gap-1.5">
          <Code aria-hidden="true" className="size-3.5" />
          {language ?? "code"}
        </span>
        <CopyCodeButton
          code={nodeText(children).replace(/\n$/, "")}
          label={copyLabel}
          copiedLabel={copiedLabel}
        />
      </figcaption>
      <pre
        {...props}
        className="overflow-x-auto px-5 pb-5 font-mono text-small text-card-foreground sm:px-6 [&_code]:bg-transparent [&_code]:p-0"
      >
        {children}
      </pre>
    </figure>
  );
};

export default CodeBlock;
