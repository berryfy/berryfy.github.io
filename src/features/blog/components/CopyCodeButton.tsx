"use client";

import { Check, Copy } from "lucide-react";

import Button from "@/components/atoms/Button";
import { useCopyToClipboard } from "@/features/blog/hooks/use-copy-to-clipboard";

interface CopyCodeButtonProps {
  code: string;
  label: string;
  copiedLabel: string;
}

// 코드 블록 복사 버튼. 복사하면 2초 동안 체크 아이콘과 완료 문구를 보여 준다.
const CopyCodeButton = ({ code, label, copiedLabel }: CopyCodeButtonProps) => {
  // 클립보드 권한이 없으면 아무것도 바꾸지 않는다. 코드는 직접 선택해 복사할 수 있다.
  const { copied, copy } = useCopyToClipboard();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => void copy(code)}
      aria-label={copied ? copiedLabel : label}
      className="text-muted-foreground hover:text-foreground"
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </Button>
  );
};

export default CopyCodeButton;
