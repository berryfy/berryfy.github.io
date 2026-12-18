"use client";

import { useEffect, useState } from "react";

// 클립보드에 글자를 복사하고, 성공하면 2초 동안 `copied`를 true로 둔다.
// 권한이 없어 복사에 실패하면 상태를 바꾸지 않고 false를 돌려준다.
export const useCopyToClipboard = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      return true;
    } catch {
      return false;
    }
  };

  return { copied, copy };
};
