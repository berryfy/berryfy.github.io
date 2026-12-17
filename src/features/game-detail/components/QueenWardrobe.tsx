"use client";

import Image from "next/image";
import { useState } from "react";
import type { PublicLocale } from "@/types/site";
import { outfits } from "@/features/game-detail/constants/outfits";

const QueenWardrobe = ({
  locale,
  title,
  hint,
}: {
  locale: PublicLocale;
  title: string;
  hint: string;
}) => {
  const [selected, setSelected] = useState(0);
  const outfit = outfits[selected];
  return (
    <section
      id="wardrobe"
      aria-labelledby="wardrobe-title"
      className="mx-auto max-w-page scroll-mt-24 px-4 sm:px-8"
    >
      <div className="grid items-center gap-6 overflow-hidden rounded-xl bg-card p-5 sm:p-8 md:grid-cols-2 md:gap-12 lg:p-12">
        <div className="@container md:col-start-2 md:row-start-1">
          <h2
            id="wardrobe-title"
            className="font-display text-display-md font-extrabold tracking-[-0.04em] text-pretty"
          >
            {title}
          </h2>
          <p className="mt-3 text-body text-muted-foreground">{hint}</p>
          <div
            role="group"
            aria-label={title}
            className="mt-6 grid grid-cols-3 gap-2 md:gap-4 @min-[310px]:max-md:grid-cols-6"
          >
            {outfits.map((item, i) => (
              <button
                type="button"
                key={item.key}
                aria-label={item[locale].name}
                aria-pressed={i === selected}
                title={item[locale].name}
                onClick={() => setSelected(i)}
                className="min-h-[44px] min-w-[44px] cursor-pointer rounded-md bg-popover transition-transform outline-none hover:bg-background focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card aria-pressed:ring-2 aria-pressed:ring-foreground motion-safe:hover:-translate-y-1 motion-reduce:transition-none"
              >
                <Image
                  src={`/images/games/queen-${item.key}-thumb.webp`}
                  width={180}
                  height={180}
                  alt=""
                  className="mx-auto w-full max-w-16 rounded-md md:max-w-24"
                />
              </button>
            ))}
          </div>
          <div className="mt-6 min-h-20" aria-live="polite" aria-atomic="true">
            <h3 className="font-display text-title-md font-extrabold">
              {outfit[locale].name}
            </h3>
            <p className="mt-2 text-body-lg">{outfit[locale].line}</p>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-md md:col-start-1 md:row-start-1">
          <Image
            src="/images/games/queen-balcony.webp"
            fill
            sizes="(min-width: 768px) 448px, 95vw"
            alt=""
            className="object-cover"
          />
          {outfits.map((item, i) => (
            <Image
              key={item.key}
              src={`/images/games/queen-${item.key}.webp`}
              fill
              sizes="(min-width: 768px) 448px, 95vw"
              alt={i === selected ? item[locale].name : ""}
              className={`object-contain p-2 motion-safe:transition-opacity motion-safe:duration-300 ${i === selected ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default QueenWardrobe;
