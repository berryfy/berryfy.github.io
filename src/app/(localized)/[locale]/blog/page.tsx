import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { createBlogIndexMetadata } from "@/features/blog/utils/metadata";
import { publicLocaleRoute } from "@/lib/locale-route";

const route = publicLocaleRoute({
  metadata: (locale) => createBlogIndexMetadata(locale),
  page: (locale) => <BlogIndexPage locale={locale} />,
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
