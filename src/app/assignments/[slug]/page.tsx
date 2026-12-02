
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Navbar from "@/components/layout/navbar";
import { getPublishedAssignmentBySlug } from "@/lib/content-service";
import AssignmentDetailContent from "./assignment-detail-content";

type AssignmentPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: AssignmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const assignment = await getPublishedAssignmentBySlug(slug);

  if (!assignment) {
    return {
      title: "Assignment not found | Görkem Altun",
    };
  }

  const content = assignment.translations.en;

  return {
    title: `${content.title} | Görkem Altun`,
    description: content.description,
  };
}

function AssignmentLoading() {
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

async function AssignmentRouteContent({
  params,
}: AssignmentPageProps) {
  const { slug } = await params;
  const assignment = await getPublishedAssignmentBySlug(slug);

  if (!assignment) {
    notFound();
  }

  return <AssignmentDetailContent assignment={assignment} />;
}

export default function AssignmentDetailPage({
  params,
}: AssignmentPageProps) {
  return (
    <Suspense fallback={<AssignmentLoading />}>
      <AssignmentRouteContent params={params} />
    </Suspense>
  );
}
