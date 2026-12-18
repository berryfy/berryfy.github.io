import { blogRoutes } from "@/features/blog/utils/routes";

const route = blogRoutes.tag.localized;

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
