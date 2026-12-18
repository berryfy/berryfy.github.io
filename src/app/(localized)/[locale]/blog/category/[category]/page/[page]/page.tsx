import { blogRoutes } from "@/features/blog/utils/routes";

const route = blogRoutes.categoryPage.localized;

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
