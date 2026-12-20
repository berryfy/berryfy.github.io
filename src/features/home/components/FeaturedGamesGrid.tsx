"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import Button from "@/components/atoms/Button";

// 접힌 카드도 HTML에는 그대로 두어 검색엔진이 읽을 수 있게 한다.
const FeaturedGamesGrid = ({
  children,
  more,
  moreLabel,
}: {
  children: ReactNode;
  more: ReactNode[];
  moreLabel: string;
}) => {
  const [expanded, setExpanded] = useState(false);
  const moreId = useId();
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (expanded) moreRef.current?.querySelector("a")?.focus();
  }, [expanded]);

  return (
    <>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {children}
        {more.length > 0 && (
          <div
            id={moreId}
            ref={moreRef}
            hidden={!expanded}
            className={expanded ? "contents" : undefined}
          >
            {more}
          </div>
        )}
      </div>
      {more.length > 0 && !expanded && (
        <div className="mt-8 flex justify-center">
          <Button
            variant="outline"
            aria-expanded={false}
            aria-controls={moreId}
            onClick={() => setExpanded(true)}
          >
            {moreLabel}
            <ChevronDown aria-hidden="true" />
          </Button>
        </div>
      )}
    </>
  );
};

export default FeaturedGamesGrid;
