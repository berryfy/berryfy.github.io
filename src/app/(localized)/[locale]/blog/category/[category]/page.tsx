import { blogRoutes } from "@/features/blog/utils/routes";

const route = blogRoutes.category.localized;

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
