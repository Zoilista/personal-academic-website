
import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";

import BlogContent from "./blog-content";
import { getPublishedBlogPosts } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes, ideas and explorations across mathematics, computer science, artificial intelligence and technology.",
};

async function BlogData() {
  await connection();

  const blogPosts = await getPublishedBlogPosts();

  return <BlogContent blogPosts={blogPosts} />;
}

function BlogLoading() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-32 sm:px-10 lg:px-16">
        <div className="h-3 w-40 animate-pulse rounded bg-muted/20" />
        <div className="mt-10 h-16 max-w-2xl animate-pulse rounded bg-muted/20" />
        <div className="mt-5 h-5 max-w-xl animate-pulse rounded bg-muted/20" />
        <div className="mt-24 space-y-8">
          <div className="h-32 animate-pulse rounded-xl bg-muted/10" />
          <div className="h-24 animate-pulse rounded-xl bg-muted/10" />
          <div className="h-24 animate-pulse rounded-xl bg-muted/10" />
        </div>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogData />
    </Suspense>
  );
}
