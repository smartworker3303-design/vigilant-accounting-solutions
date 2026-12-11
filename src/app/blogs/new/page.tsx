import type { Metadata } from "next";
import BlogEditorWorkspace from "@/components/admin/BlogEditorWorkspace";

export const metadata: Metadata = {
  title: "Write New Blog",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewBlogPage() {
  return <BlogEditorWorkspace mode="create" />;
}
