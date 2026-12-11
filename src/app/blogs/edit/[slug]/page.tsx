import type { Metadata } from "next";
import BlogEditorWorkspace from "@/components/admin/BlogEditorWorkspace";

export const metadata: Metadata = {
  title: "Edit Blog",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogEditorWorkspace mode="edit" slug={slug} />;
}
