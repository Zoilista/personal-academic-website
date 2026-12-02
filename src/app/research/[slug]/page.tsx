
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FileText,
  FlaskConical,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import ContentRenderer from "@/components/research/content-renderer";
import { getPublishedResearchBySlug } from "@/lib/content-service";
import ResearchDetailContent from "./research-detail-content";

type ResearchPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ResearchPageProps): Promise<Metadata> {
  const { slug } = await params;
  const research = await getPublishedResearchBySlug(slug);

  if (!research) {
    return { title: "Research not found" };
  }

  return {
    title: research.translations.en.title,
    description: research.translations.en.subtitle,
  };
}

function ResearchLoading() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
      <div className="h-3 w-28 animate-pulse rounded bg-surface-secondary" />
      <div className="mt-10 h-16 max-w-3xl animate-pulse rounded-lg bg-surface-secondary" />
      <div className="mt-5 h-5 max-w-xl animate-pulse rounded bg-surface-secondary" />
      <div className="mt-16 h-64 animate-pulse rounded-xl bg-surface-secondary" />
    </div>
  );
}

async function ResearchRouteContent({
  params,
}: ResearchPageProps) {
  const { slug } = await params;
  const research = await getPublishedResearchBySlug(slug);

  if (!research) {
    notFound();
  }

  return (
    <ResearchDetailContent
      research={research}
      renderer={ContentRenderer}
      icons={{
        ArrowLeft,
        ArrowUpRight,
        BookOpen,
        CalendarDays,
        ExternalLink,
        FileText,
        FlaskConical,
      }}
    />
  );
}

export default function ResearchDetailPage({
  params,
}: ResearchPageProps) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <Suspense fallback={<ResearchLoading />}>
        <ResearchRouteContent params={params} />
      </Suspense>
    </main>
  );
}
