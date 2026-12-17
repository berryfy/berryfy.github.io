import AccentPeriods from "@/components/atoms/AccentPeriods";
import type { Product } from "@/features/home/constants/catalog";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

interface ProductGroupProps {
  id: string;
  title: string;
  description: string;
  apps: readonly Product[];
  compact?: boolean;
}

// 제품 섹션의 한 열. 영어 제목 + 언어별 설명 + 앱 이름 목록.
// compact: 팬 앱처럼 수가 많을 때 이름을 이어서 흘려 쓴다.
const ProductGroup = ({
  id,
  title,
  description,
  apps,
  compact = false,
}: ProductGroupProps) => (
  <section aria-labelledby={`${id}-title`} className="flex flex-col">
    <h3
      id={`${id}-title`}
      lang="en"
      className="font-display text-title-lg font-extrabold tracking-[-0.03em]"
    >
      <AccentPeriods text={title} />
    </h3>
    <p className="mt-3 text-small text-pretty text-muted-foreground">
      {description}
    </p>

    {compact ? (
      <p className="mt-8 text-body leading-loose font-semibold">
        {apps.map((app, index) => (
          // 구분점이 줄 맨 앞에 오지 않도록 이름과 뒤 구분점을 한 덩어리로 묶는다.
          <span key={app.iconPath}>
            <span className="whitespace-nowrap">
              {app.name.replace(/ Stan$/, "")}
              {index < apps.length - 1 ? (
                <span aria-hidden="true" className="text-muted-foreground">
                  {" ·"}
                </span>
              ) : null}
            </span>{" "}
          </span>
        ))}
      </p>
    ) : (
      <ul className="mt-8 grid gap-5">
        {apps.map((app) => (
          <li key={app.iconPath}>
            {app.href ? (
              <a
                href={app.href}
                rel={app.external ? "external" : undefined}
                className="group flex items-center gap-3 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
              >
                <Image
                  src={app.iconPath}
                  width={256}
                  height={256}
                  alt=""
                  className="size-11 shrink-0 rounded-sm"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-body font-semibold wrap-anywhere group-hover:text-link">
                    {app.name}
                  </span>
                  <span className="mt-0.5 block text-caption text-muted-foreground">
                    {app.category}
                  </span>
                </span>
                {app.external ? (
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground group-hover:text-link"
                  />
                ) : (
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground group-hover:text-link"
                  />
                )}
              </a>
            ) : (
              <>
                <p className="text-title-sm font-semibold">{app.name}</p>
                <p className="mt-0.5 text-small text-muted-foreground">
                  {app.category}
                </p>
              </>
            )}
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default ProductGroup;
