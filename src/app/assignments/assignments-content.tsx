
"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  FileText,
  FolderOpen,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import { useLanguage } from "@/components/providers/language-provider";
import { translations } from "@/data/translations";
import type { Assignment } from "@/data/assignments";

type AssignmentsContentProps = {
  assignments: Assignment[];
};

const statusLabels = {
  tr: {
    completed: "Tamamlandı",
    "in-progress": "Devam ediyor",
    upcoming: "Yaklaşan",
  },
  en: {
    completed: "Completed",
    "in-progress": "In progress",
    upcoming: "Upcoming",
  },
};

export default function AssignmentsContent({
  assignments,
}: AssignmentsContentProps) {
  const { language } = useLanguage();
  const t = translations[language].assignments;
  const common = translations[language].common;

  const localizedAssignments = assignments.map((assignment) => ({
    ...assignment,
    content: assignment.translations[language],
  }));

  const courses = [
    language === "tr" ? "Tüm dersler" : "All courses",
    ...new Set(
      localizedAssignments.map(
        (assignment) => assignment.content.course
      )
    ),
  ];

  const completedCount = assignments.filter(
    (assignment) => assignment.status === "completed"
  ).length;

  const inProgressCount = assignments.filter(
    (assignment) => assignment.status === "in-progress"
  ).length;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 sm:px-10 lg:px-16">
        <section className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t.eyebrow}
            </span>
          </div>

          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {language === "tr" ? (
              <>
                Öğrenmek,
                <br />
                <span className="text-muted-foreground">uygulamada.</span>
              </>
            ) : (
              <>
                Learning
                <br />
                <span className="text-muted-foreground">in practice.</span>
              </>
            )}
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {t.description}
          </p>
        </section>

        <section className="mt-16 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {t.total}
              </span>
              <FolderOpen size={18} className="text-muted-foreground" />
            </div>
            <p className="mt-5 text-3xl font-semibold tabular-nums">
              {assignments.length.toString().padStart(2, "0")}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {t.completed}
              </span>
              <BookOpen size={18} className="text-muted-foreground" />
            </div>
            <p className="mt-5 text-3xl font-semibold tabular-nums">
              {completedCount.toString().padStart(2, "0")}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {t.inProgress}
              </span>
              <CalendarDays size={18} className="text-muted-foreground" />
            </div>
            <p className="mt-5 text-3xl font-semibold tabular-nums">
              {inProgressCount.toString().padStart(2, "0")}
            </p>
          </div>
        </section>

        <section className="mt-24">
          <div className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {t.course}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                {language === "tr" ? "Ödev arşivi" : "Assignment archive"}
              </h2>
            </div>

            <span className="text-sm text-muted-foreground">
              {assignments.length} {language === "tr" ? "kayıt" : "entries"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 py-7">
            {courses.map((course, index) => (
              <span
                key={course}
                className={`rounded-full border px-4 py-2 text-xs font-medium ${
                  index === 0
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground"
                }`}
              >
                {course}
              </span>
            ))}
          </div>

          {localizedAssignments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border px-6 py-20 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                <FileText size={24} className="text-muted-foreground" />
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight">
                {language === "tr"
                  ? "Akademik arşivin burada başlıyor."
                  : "Your academic archive starts here."}
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                {language === "tr"
                  ? "Ders çalışmaları, alıştırmalar ve teknik projeler koleksiyona eklendikçe burada görünecek."
                  : "Coursework, exercises and technical projects will appear here as they are added to the collection."}
              </p>

              <p className="mt-6 text-xs text-muted-foreground">
                {t.noAssignments}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {localizedAssignments.map((assignment, index) => (
                <Link
                  key={assignment.slug}
                  href={`/assignments/${assignment.slug}`}
                  className="group grid gap-4 py-8 transition-colors hover:bg-secondary/30 sm:grid-cols-[60px_1fr_auto] sm:gap-8"
                >
                  <span className="pt-1 text-sm tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="font-medium text-accent">
                        {assignment.content.course}
                      </span>
                      <span>{assignment.semester}</span>
                      <span>
                        {statusLabels[language][assignment.status]}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                      {assignment.content.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                      {assignment.content.description}
                    </p>

                    {assignment.content.technologies &&
                      assignment.content.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {assignment.content.technologies.map(
                            (technology) => (
                              <span
                                key={technology}
                                className="rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground"
                              >
                                {technology}
                              </span>
                            )
                          )}
                        </div>
                      )}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground sm:justify-end">
                    {common.viewDetails}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="mt-20 rounded-2xl border border-border bg-secondary/40 p-7 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {language === "tr" ? "Derslerin ötesinde" : "Beyond coursework"}
          </p>

          <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                {language === "tr"
                  ? "Bağımsız araştırmaları keşfet."
                  : "Explore independent research."}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {language === "tr"
                  ? "Teknik incelemeleri ve araştırma projelerini keşfet."
                  : "Discover technical investigations and research projects."}
              </p>
            </div>

            <Link
              href="/research"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-accent"
            >
              {language === "tr" ? "Araştırmaları gör" : "View research"}
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>

      <footer className="border-t border-border px-6 py-8 text-center text-xs text-muted-foreground">
        © 2026 Görkem Altun. {common.footer}
      </footer>
    </main>
  );
}
