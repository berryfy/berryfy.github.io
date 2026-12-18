"use client";

import { Info } from "lucide-react";
import { useId } from "react";

import type { PostCoverCredit } from "@/features/blog/types/blog";

type ImageCreditProps =
  | {
      credit: PostCoverCredit;
      label: string;
      publicDomain: string;
      aiNotice?: never;
    }
  | { aiNotice: string; credit?: never; label?: never; publicDomain?: never };

const ImageCredit = ({
  credit,
  label,
  publicDomain,
  aiNotice,
}: ImageCreditProps) => {
  const id = useId();
  const license =
    credit?.license === "public-domain" ? publicDomain : credit?.license;

  return (
    <div className="group/credit absolute right-1 bottom-1">
      <button
        type="button"
        aria-label={label ?? "AI"}
        onClick={(event) => event.currentTarget.focus()}
        onKeyDown={(event) => {
          if (event.key === "Escape") event.currentTarget.blur();
        }}
        aria-describedby={id}
        className="grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-full bg-background/40 text-caption font-bold text-foreground/70 backdrop-blur-sm transition-colors group-focus-within/credit:text-foreground group-hover/credit:bg-background/70 group-hover/credit:text-foreground"
        >
          {credit ? <Info className="size-4" /> : "AI"}
        </span>
      </button>
      <div
        id={id}
        role="tooltip"
        className="pointer-events-none absolute right-0 bottom-full mb-1 w-max max-w-80 rounded-md bg-popover px-3 py-2 text-caption text-popover-foreground opacity-0 shadow-overlay transition-opacity group-focus-within/credit:pointer-events-auto group-focus-within/credit:opacity-100 group-hover/credit:pointer-events-auto group-hover/credit:opacity-100"
      >
        {credit ? (
          <>
            <span className="text-muted-foreground">{label}</span>
            <br />
            {credit.author},{" "}
            <a
              href={credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-primary"
            >
              {credit.source}
            </a>
            {license ? (
              <span className="whitespace-nowrap"> · {license}</span>
            ) : null}
          </>
        ) : (
          aiNotice
        )}
      </div>
    </div>
  );
};

export default ImageCredit;
