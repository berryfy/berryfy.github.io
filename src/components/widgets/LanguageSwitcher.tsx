import Link from "next/link";

import { localeDetails, siteLocales } from "@/constants/site";
import { cn } from "@/lib/utils";
import type { LanguageOption, SiteLocale } from "@/types/site";

interface LanguageSwitcherProps {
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

// 펼침 없이 보이는 언어 목록. 모바일 메뉴·푸터에서 쓴다. 현재 언어는 굵고 밝은 글자로 표시한다.
const LanguageSwitcher = ({
  locale,
  label,
  paths,
  options,
  current = locale,
}: LanguageSwitcherProps) => (
  <nav aria-label={label}>
    <ul className="flex flex-wrap items-center gap-1">
      {(options ?? toOptions(paths)).map((item) => {
        const isActive = item.code === current;

        return (
          <li key={item.code}>
            <Link
              href={item.path}
              hrefLang={item.code}
              lang={item.code}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex h-11 items-center rounded-full px-3 text-small transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
                isActive
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  </nav>
);

export default LanguageSwitcher;
