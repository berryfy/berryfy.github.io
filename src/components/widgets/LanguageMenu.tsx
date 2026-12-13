"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import Button from "@/components/atoms/Button";
import { localeDetails, siteLocales } from "@/constants/site";
import { cn } from "@/lib/utils";
import type { LanguageOption, SiteLocale } from "@/types/site";

interface LanguageMenuProps {
  locale: SiteLocale;
  label: string;
  paths: Record<SiteLocale, string>;
  /** Replaces the site languages, for a page offered in more languages. */
  options?: readonly LanguageOption[];
  current?: string;
}

const toOptions = (paths: Record<SiteLocale, string>): LanguageOption[] =>
  siteLocales.map((code) => ({
    code,
    label: localeDetails[code].label,
    shortLabel: localeDetails[code].shortLabel,
    path: paths[code],
  }));

// 헤더용 언어 선택. 메뉴와 같은 글자 스타일로 현재 언어 이름을 보여 주고, 펼친 목록의 현재 언어는 굵고 밝은 글자로 표시한다.
const LanguageMenu = ({
  locale,
  label,
  paths,
  options,
  current = locale,
}: LanguageMenuProps) => {
  const items = options ?? toOptions(paths);
  const selected = items.find((item) => item.code === current) ?? items[0];
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className="relative">
      <Button
        ref={triggerRef}
        variant="ghost"
        size="sm"
        className="h-11 gap-1 px-3 font-medium text-muted-foreground hover:bg-transparent hover:text-foreground aria-expanded:text-foreground"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={`${label}: ${selected.label}`}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span lang={selected.code}>{selected.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </Button>

      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute top-full right-0 z-10 mt-2 w-max min-w-44 rounded-lg bg-popover p-1.5 text-popover-foreground shadow-overlay"
      >
        <ul>
          {items.map((item) => {
            const isActive = item.code === selected.code;

            return (
              <li key={item.code}>
                <Link
                  href={item.path}
                  hrefLang={item.code}
                  lang={item.code}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-sm px-3 text-small transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/60",
                    isActive
                      ? "font-semibold text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="flex-1">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-caption text-muted-foreground"
                  >
                    {item.shortLabel}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default LanguageMenu;
