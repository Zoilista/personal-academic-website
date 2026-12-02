
import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";

import AssignmentsContent from "./assignments-content";
import { getPublishedAssignments } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Assignments",
  description:
    "Academic coursework, exercises and technical projects in mathematics and computer science.",
};

async function AssignmentsData() {
  await connection();

  const assignments = await getPublishedAssignments();

  return <AssignmentsContent assignments={assignments} />;
}

function AssignmentsLoading() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-32 sm:px-10 lg:px-16">
        <div className="h-3 w-40 animate-pulse rounded bg-muted/20" />
        <div className="mt-10 h-16 max-w-2xl animate-pulse rounded bg-muted/20" />
        <div className="mt-5 h-5 max-w-xl animate-pulse rounded bg-muted/20" />

        <div className="mt-20 grid gap-4 sm:grid-cols-3">
          <div className="h-28 animate-pulse rounded-xl bg-muted/10" />
          <div className="h-28 animate-pulse rounded-xl bg-muted/10" />
          <div className="h-28 animate-pulse rounded-xl bg-muted/10" />
        </div>

        <div className="mt-24 space-y-8">
          <div className="h-24 animate-pulse rounded-xl bg-muted/10" />
          <div className="h-24 animate-pulse rounded-xl bg-muted/10" />
        </div>
      </div>
    </main>
  );
}

export default function AssignmentsPage() {
  return (
    <Suspense fallback={<AssignmentsLoading />}>
      <AssignmentsData />
    </Suspense>
  );
}
