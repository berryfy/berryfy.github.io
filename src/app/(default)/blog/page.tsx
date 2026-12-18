import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { createBlogIndexMetadata } from "@/features/blog/utils/metadata";

export const metadata = createBlogIndexMetadata("en");

export default function Page() {
  return <BlogIndexPage locale="en" />;
}
