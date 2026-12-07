import type { Metadata } from "next";
import BlogList from "@/components/BlogList";

export const metadata: Metadata = { title: "Blogs · Dream Kasper" };

export default function BlogsPage() {
  return (
    <main id="blogs">
      <BlogList />
    </main>
  );
}
