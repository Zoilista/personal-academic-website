
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  GraduationCap,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import { useLanguage } from "@/components/providers/language-provider";
import ContentRenderer from "@/components/research/content-renderer";
import type { Assignment } from "@/data/assignments";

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

const copy = {
  tr: {
    back: "Ödevlere dön",
    detailsPreparing: "Ödev detayları hazırlanıyor.",
    moreInfo: "Daha fazla bilgi yakında burada olacak.",
    resources: "Kaynaklar",
    files: "Ödev dosyaları",
    backToAll: "Tüm ödevlere dön",
    courseInfo: "Ders bilgileri",
    course: "Ders",
    courseCode: "Ders kodu",
    semester: "Dönem",
    status: "Durum",
    importantDates: "Önemli tarihler",
    assigned: "Verilme tarihi",
    dueDate: "Son teslim tarihi",
    completed: "Tamamlanma tarihi",
    technologies: "Kullanılan teknolojiler",
    preview: "PDF önizlemesi",
    download: "PDF İndir",
    openNewTab: "Yeni sekmede aç",
    footer: "Tüm hakları saklıdır.",
  },
  en: {
    back: "Back to assignments",
    detailsPreparing: "Assignment details are being prepared.",
    moreInfo: "More information will be available soon.",
    resources: "Resources",
    files: "Assignment files",
    backToAll: "Back to all assignments",
    courseInfo: "Course information",
    course: "Course",
    courseCode: "Course code",
    semester: "Semester",
    status: "Status",
    importantDates: "Important dates",
    assigned: "Assigned",
    dueDate: "Due date",
    completed: "Completed",
    technologies: "Technologies",
    preview: "PDF preview",
    download: "Download PDF",
    openNewTab: "Open in new tab",
    footer: "All rights reserved.",
  },
};

export default function AssignmentDetailContent({
  assignment,
}: {
  assignment: Assignment;
}) {
  const { language } = useLanguage();

  const content = assignment.translations[language];
  const t = copy[language];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <article className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <Link
          href="/assignments"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} />
          {t.back}
        </Link>

        <header className="mx-auto mt-16 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="rounded-full border border-border px-3 py-1.5 font-medium text-foreground">
              {content.course}
            </span>

            <span>{assignment.semester}</span>

            <span>{statusLabels[language][assignment.status]}</span>
          </div>

          <h1 className="mt-8 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {content.title}
          </h1>

          <p className="mt-7 text-lg leading-8 text-muted-foreground">
            {content.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {content.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        <div className="mx-auto mt-16 grid max-w-5xl gap-14 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="min-w-0">
            {content.content.length > 0 ? (
              <ContentRenderer blocks={content.content} />
            ) : (
              <div className="rounded-xl border border-dashed border-border p-8 text-center">
                <FileText
                  size={24}
                  className="mx-auto text-muted-foreground"
                />
                <p className="mt-4 font-medium">
                  {t.detailsPreparing}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t.moreInfo}
                </p>
              </div>
            )}

            {assignment.files.length > 0 && (
              <section className="mt-16 border-t border-border pt-10">
                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {t.resources}
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                    {t.files}
                  </h2>
                </div>

                <div className="space-y-8">
                  {assignment.files.map((file) => {
                    const isPdf = file.type === "pdf";
                    const downloadUrl = `${file.url}?download=1`;

                    return (
                      <div
                        key={file.url}
                        className="overflow-hidden rounded-xl border border-border"
                      >
                        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                              {file.type === "code" ? (
                                <FileCode2
                                  size={18}
                                  className="text-muted-foreground"
                                />
                              ) : (
                                <FileText
                                  size={18}
                                  className="text-muted-foreground"
                                />
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">
                                {file.name}
                              </p>

                              <p className="mt-1 text-xs text-muted-foreground">
                                {file.type.toUpperCase()}
                                {file.size ? ` · ${file.size}` : ""}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 flex-wrap gap-2">
                            {isPdf && (
                              <a
                                href={file.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary"
                              >
                                <ExternalLink size={15} />
                                {t.openNewTab}
                              </a>
                            )}

                            <a
                              href={isPdf ? downloadUrl : file.url}
                              download={file.name}
                              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#a7e4c1] bg-[#a7e4c1] px-4 py-2 text-sm font-semibold text-[#1d3930] transition-colors hover:border-[#95d8b2] hover:bg-[#95d8b2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a7e4c1] focus-visible:ring-offset-2"
                            >
                              <Download size={15} />
                              {t.download}
                            </a>
                          </div>
                        </div>

                        {isPdf && (
                          <div className="border-t border-border bg-secondary/20 p-3 sm:p-4">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              {t.preview}
                            </p>

                            <iframe
                              src={file.url}
                              title={file.name}
                              className="h-[520px] w-full rounded-lg border border-border bg-white sm:h-[700px]"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <div className="mt-16 border-t border-border pt-8">
              <Link
                href="/assignments"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
              >
                <ArrowLeft size={16} />
                {t.backToAll}
              </Link>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-xl border border-border p-5">
              <div className="flex items-center gap-2">
                <GraduationCap
                  size={17}
                  className="text-muted-foreground"
                />
                <h2 className="text-sm font-semibold">
                  {t.courseInfo}
                </h2>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t.course}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    {content.course}
                  </p>
                </div>

                {assignment.courseCode && (
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t.courseCode}
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {assignment.courseCode}
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-xs text-muted-foreground">
                    {t.semester}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    {assignment.semester}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    {t.status}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    {statusLabels[language][assignment.status]}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border p-5">
              <div className="flex items-center gap-2">
                <CalendarDays
                  size={17}
                  className="text-muted-foreground"
                />
                <h2 className="text-sm font-semibold">
                  {t.importantDates}
                </h2>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t.assigned}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    {assignment.assignedAt}
                  </p>
                </div>

                {assignment.dueDate && (
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t.dueDate}
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {assignment.dueDate}
                    </p>
                  </div>
                )}

                {assignment.completedAt && (
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t.completed}
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {assignment.completedAt}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {content.technologies &&
              content.technologies.length > 0 && (
                <div className="rounded-xl border border-border p-5">
                  <div className="flex items-center gap-2">
                    <Clock3
                      size={17}
                      className="text-muted-foreground"
                    />
                    <h2 className="text-sm font-semibold">
                      {t.technologies}
                    </h2>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {content.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-secondary px-2.5 py-1.5 text-xs text-muted-foreground"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              )}
          </aside>
        </div>
      </article>

      <footer className="border-t border-border px-6 py-8 text-center text-xs text-muted-foreground">
        © 2026 Görkem Altun. {t.footer}
      </footer>
    </main>
  );
}
