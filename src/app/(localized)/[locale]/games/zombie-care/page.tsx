import { zombie } from "@/constants/games";
import { notFound } from "next/navigation";
import GameDetailPage from "@/features/game-detail/components/GameDetailPage";
import { createGameMetadata } from "@/features/game-detail/utils/metadata";
import { publicLocaleFromSlug, publicLocaleParams } from "@/lib/locale";
export const dynamicParams = false;
export function generateStaticParams() {
  return publicLocaleParams();
}
interface Props {
  params: Promise<{ locale: string }>;
}
export async function generateMetadata({ params }: Props) {
  const locale = publicLocaleFromSlug((await params).locale);
  return locale ? createGameMetadata(zombie, locale) : {};
}
export default async function Page({ params }: Props) {
  const locale = publicLocaleFromSlug((await params).locale);
  if (!locale || locale === "en") notFound();
  return <GameDetailPage game={zombie} locale={locale} />;
}
