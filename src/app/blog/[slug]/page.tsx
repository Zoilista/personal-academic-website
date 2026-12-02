
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Navbar from "@/components/layout/navbar";
import { getPublishedBlogPostBySlug } from "@/lib/content-service";
import BlogDetailContent from "./blog-detail-content";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = await getPublishedBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Blog post not found | Görkem Altun",
    };
  }

  return {
    title: `${post.translations.en.title} | Görkem Altun`,
    description: post.translations.en.excerpt,
  };
}

function BlogLoading() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-20 sm:px-10 lg:px-16">
        <div className="h-4 w-28 animate-pulse rounded bg-secondary" />

        <div className="mx-auto mt-20 max-w-3xl space-y-6">
          <div className="h-5 w-40 animate-pulse rounded bg-secondary" />
          <div className="h-16 w-full animate-pulse rounded bg-secondary" />
          <div className="h-5 w-3/4 animate-pulse rounded bg-secondary" />
        </div>
      </div>
    </main>
  );
}

async function BlogRouteContent({ params }: BlogPageProps) {
  const { slug } = await params;

  const post = await getPublishedBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogDetailContent post={post} />;
}

export default function BlogDetailPage({
  params,
}: BlogPageProps) {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogRouteContent params={params} />
    </Suspense>
  );
}
