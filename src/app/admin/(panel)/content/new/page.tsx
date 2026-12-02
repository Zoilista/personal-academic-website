
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  BookOpen,
  FlaskConical,
  NotebookPen,
  Save,
  FileUp,
  FileText,
  X,
} from "lucide-react";

type ContentType = "ASSIGNMENT" | "BLOG" | "RESEARCH";
type PublicationStatus = "DRAFT" | "PUBLISHED";

const contentTypes = [
  {
    id: "ASSIGNMENT" as const,
    label: "Ödev",
    description: "Ders ödevleri ve projeler",
    icon: BookOpen,
  },
  {
    id: "BLOG" as const,
    label: "Blog",
    description: "Teknik yazılar ve notlar",
    icon: NotebookPen,
  },
  {
    id: "RESEARCH" as const,
    label: "Araştırma",
    description: "Akademik çalışmalar",
    icon: FlaskConical,
  },
];

const courses = [
  { value: "analysis-1", tr: "Analiz 1", en: "Calculus I" },
  {
    value: "abstract-mathematics-1",
    tr: "Soyut Matematik 1",
    en: "Abstract Mathematics I",
  },
  {
    value: "linear-algebra-1",
    tr: "Lineer Cebir 1",
    en: "Linear Algebra I",
  },
  {
    value: "computer-programming",
    tr: "Bilgisayarlı Programlama",
    en: "Computer Programming",
  },
  {
    value: "basic-computer-technologies",
    tr: "Temel Bilgisayar Teknolojileri",
    en: "Basic Computer Technologies",
  },
  { value: "geometry-1", tr: "Geometri 1", en: "Geometry I" },
  {
    value: "introduction-to-university-life",
    tr: "Üniversite Hayatına Giriş",
    en: "Introduction to University Life",
  },
  {
    value: "academic-writing",
    tr: "Akademik Yazım",
    en: "Academic Writing",
  },
];

const MAX_FILE_SIZE = 4 * 1024 * 1024;

const inputClass =
  "mt-2 w-full rounded-xl border border-black/[0.08] bg-transparent px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#6aaf86] dark:border-white/[0.1]";

const sectionClass =
  "rounded-2xl border border-black/[0.07] bg-white p-6 dark:border-white/[0.08] dark:bg-white/[0.03]";

function splitTags(value: string) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function createSlug(value: string) {
  return value
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function NewContentPage() {
  const router = useRouter();

  const [type, setType] = useState<ContentType>("ASSIGNMENT");
  const [publicationStatus, setPublicationStatus] =
    useState<PublicationStatus>("DRAFT");

  const [titleTr, setTitleTr] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [slug, setSlug] = useState("");
  const [descriptionTr, setDescriptionTr] = useState("");
  const [descriptionEn, setDescriptionEn] = useState("");
  const [bodyTr, setBodyTr] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [tagsTr, setTagsTr] = useState("");
  const [tagsEn, setTagsEn] = useState("");

  const [courseSelection, setCourseSelection] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [semester, setSemester] = useState("");
  const [assignedAt, setAssignedAt] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignmentStatus, setAssignmentStatus] = useState<
    "completed" | "in-progress" | "upcoming"
  >("upcoming");

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [createdContentId, setCreatedContentId] = useState<string | null>(
    null
  );

  const [categoryTr, setCategoryTr] = useState("");
  const [categoryEn, setCategoryEn] = useState("");
  const [researchDate, setResearchDate] = useState("");
  const [researchType, setResearchType] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const selectedCourse = courses.find(
    (course) => course.value === courseSelection
  );

  function handlePdfChange(file: File | null) {
    setError("");
    setSuccess("");

    if (!file) {
      setPdfFile(null);
      return;
    }

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Yalnızca PDF dosyası yükleyebilirsin.");
      return;
    }

    if (file.size === 0) {
      setError("Seçtiğin PDF dosyası boş.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("PDF dosyası en fazla 4 MB olabilir.");
      return;
    }

    setPdfFile(file);
  }

  function buildPayload() {
    const finalSlug = slug.trim() || createSlug(titleTr);

    const common = {
      type,
      slug: finalSlug,
      publicationStatus,
      featured: false,
    };

    if (type === "ASSIGNMENT") {
      return {
        ...common,
        semester,
        assignedAt,
        ...(courseCode.trim() && { courseCode: courseCode.trim() }),
        ...(dueDate && { dueDate }),
        status: assignmentStatus,
        translations: {
          tr: {
            title: titleTr.trim(),
            description: descriptionTr.trim(),
            course: selectedCourse?.tr ?? "",
            tags: splitTags(tagsTr),
            content: [{ type: "paragraph", text: bodyTr.trim() }],
          },
          en: {
            title: titleEn.trim(),
            description: descriptionEn.trim(),
            course: selectedCourse?.en ?? "",
            tags: splitTags(tagsEn),
            content: [{ type: "paragraph", text: bodyEn.trim() }],
          },
        },
      };
    }

    if (type === "BLOG") {
      return {
        ...common,
        translations: {
          tr: {
            title: titleTr.trim(),
            excerpt: descriptionTr.trim(),
            category: categoryTr.trim(),
            tags: splitTags(tagsTr),
            content: [{ type: "paragraph", text: bodyTr.trim() }],
          },
          en: {
            title: titleEn.trim(),
            excerpt: descriptionEn.trim(),
            category: categoryEn.trim(),
            tags: splitTags(tagsEn),
            content: [{ type: "paragraph", text: bodyEn.trim() }],
          },
        },
      };
    }

    return {
      ...common,
      date: researchDate,
      sections: [
        {
          id: "introduction",
          translations: {
            tr: {
              label: "01",
              title: "Giriş",
              paragraphs: [bodyTr.trim()],
              content: [{ type: "paragraph", text: bodyTr.trim() }],
            },
            en: {
              label: "01",
              title: "Introduction",
              paragraphs: [bodyEn.trim()],
              content: [{ type: "paragraph", text: bodyEn.trim() }],
            },
          },
        },
      ],
      references: {
        tr: [],
        en: [],
      },
      translations: {
        tr: {
          title: titleTr.trim(),
          subtitle: descriptionTr.trim(),
          category: categoryTr.trim(),
          status: "Devam ediyor",
          type: researchType.trim(),
          abstract: descriptionTr.trim() ? [descriptionTr.trim()] : [],
        },
        en: {
          title: titleEn.trim(),
          subtitle: descriptionEn.trim(),
          category: categoryEn.trim(),
          status: "In progress",
          type: researchType.trim(),
          abstract: descriptionEn.trim() ? [descriptionEn.trim()] : [],
        },
      },
    };
  }

  async function uploadPdf(contentId: string) {
    if (!pdfFile) return;

    const formData = new FormData();
    formData.append("file", pdfFile);

    const response = await fetch(
      `/api/admin/content/${contentId}/files`,
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error || "PDF yüklenirken bir hata oluştu."
      );
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!createdContentId) {
      if (!titleTr.trim() || !titleEn.trim()) {
        setError("Türkçe ve İngilizce başlıkları doldurmalısın.");
        return;
      }

      if (!bodyTr.trim() || !bodyEn.trim()) {
        setError("Türkçe ve İngilizce içerik metinlerini doldurmalısın.");
        return;
      }

      if (
        type === "ASSIGNMENT" &&
        (!courseSelection || !semester.trim() || !assignedAt)
      ) {
        setError("Ders, dönem ve veriliş tarihi alanları zorunludur.");
        return;
      }

      if (type === "RESEARCH" && !researchDate) {
        setError("Araştırma tarihini girmelisin.");
        return;
      }

      if (type === "ASSIGNMENT" && pdfFile) {
        if (!pdfFile.name.toLowerCase().endsWith(".pdf")) {
          setError("Yalnızca PDF dosyası yükleyebilirsin.");
          return;
        }

        if (pdfFile.size === 0) {
          setError("Seçtiğin PDF dosyası boş.");
          return;
        }

        if (pdfFile.size > MAX_FILE_SIZE) {
          setError("PDF dosyası en fazla 4 MB olabilir.");
          return;
        }
      }
    }

    setLoading(true);

    try {
      let contentId = createdContentId;

      if (!contentId) {
        const response = await fetch("/api/admin/content", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(buildPayload()),
        });

        const result = await response.json();

        if (!response.ok) {
          const details = Array.isArray(result.details)
            ? result.details
                .map(
                  (item: { field: string; message: string }) =>
                    `${item.field}: ${item.message}`
                )
                .join(" | ")
            : "";

          throw new Error(
            details
              ? `${result.error} ${details}`
              : result.error || "İçerik kaydedilemedi."
          );
        }

        // API yanıtı { message, content: { id, slug, type, status } }
        // şeklinde olduğu için ID result.content.id üzerinden alınmalı.
        const newContentId = result.content?.id;

        if (
          typeof newContentId !== "string" ||
          !newContentId
        ) {
          throw new Error(
            "İçerik oluşturuldu ancak sunucudan içerik kimliği alınamadı."
          );
        }

        contentId = newContentId;
        setCreatedContentId(newContentId);
      }

      if (type === "ASSIGNMENT" && pdfFile) {
        if (!contentId) {
          throw new Error("İçerik kimliği alınamadı.");
        }

        try {
          await uploadPdf(contentId);
        } catch (uploadError) {
          throw new Error(
            `Ödev kaydedildi ancak PDF yüklenemedi. ${
              uploadError instanceof Error
                ? uploadError.message
                : "Bilinmeyen bir hata oluştu."
            } Tekrar Kaydet'e basarak PDF yüklemesini yeniden deneyebilirsin.`
          );
        }
      }

      setSuccess("İçerik başarıyla kaydedildi.");
      router.push("/admin/content");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Beklenmeyen bir hata oluştu."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/admin/content"
        className="mb-7 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-[#6aaf86]"
      >
        <ArrowLeft className="h-4 w-4" />
        İçeriklere dön
      </Link>

      <header className="mb-9">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6aaf86]">
          Content Editor
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Yeni içerik oluştur
        </h1>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          Yeni bir ödev, blog yazısı veya araştırma ekle.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-7">
        <section className={sectionClass}>
          <h2 className="font-semibold">İçerik türü</h2>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Oluşturmak istediğin içerik türünü seç.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {contentTypes.map((item) => {
              const Icon = item.icon;
              const selected = type === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setType(item.id)}
                  disabled={loading || Boolean(createdContentId)}
                  className={`rounded-xl border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    selected
                      ? "border-[#6aaf86] bg-[#a7e4c1]/10"
                      : "border-black/[0.08] hover:border-[#6aaf86] dark:border-white/[0.1]"
                  }`}
                >
                  <Icon
                    className={`mb-4 h-5 w-5 ${
                      selected ? "text-[#6aaf86]" : "text-neutral-400"
                    }`}
                  />
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="font-semibold">Temel bilgiler</h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">
                Başlık (Türkçe)
              </label>
              <input
                required
                disabled={Boolean(createdContentId)}
                value={titleTr}
                onChange={(event) => setTitleTr(event.target.value)}
                className={inputClass}
                placeholder="İçerik başlığı"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Title (English)
              </label>
              <input
                required
                disabled={Boolean(createdContentId)}
                value={titleEn}
                onChange={(event) => setTitleEn(event.target.value)}
                className={inputClass}
                placeholder="Content title"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-sm font-medium">
                URL adresi (slug)
              </label>
              <input
                disabled={Boolean(createdContentId)}
                value={slug}
                onChange={(event) => setSlug(event.target.value)}
                className={inputClass}
                placeholder="ornek-icerik-basligi"
              />
              <p className="mt-2 text-xs text-neutral-500">
                Boş bırakırsan Türkçe başlıktan otomatik oluşturulur.
              </p>
            </div>

            <div>
              <label className="text-sm font-medium">
                {type === "BLOG" ? "Özet (Türkçe)" : "Açıklama (Türkçe)"}
              </label>
              <textarea
                disabled={Boolean(createdContentId)}
                value={descriptionTr}
                onChange={(event) => setDescriptionTr(event.target.value)}
                className={inputClass}
                rows={4}
                placeholder="İçeriğin kısa açıklaması..."
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                {type === "BLOG" ? "Excerpt (English)" : "Description (English)"}
              </label>
              <textarea
                disabled={Boolean(createdContentId)}
                value={descriptionEn}
                onChange={(event) => setDescriptionEn(event.target.value)}
                className={inputClass}
                rows={4}
                placeholder="A short description..."
              />
            </div>
          </div>
        </section>

        {type === "ASSIGNMENT" && (
          <section className={sectionClass}>
            <h2 className="font-semibold">Ödev bilgileri</h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">
                  Ders adı
                </label>
                <select
                  required
                  disabled={Boolean(createdContentId)}
                  value={courseSelection}
                  onChange={(event) =>
                    setCourseSelection(event.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Ders seç</option>
                  {courses.map((course) => (
                    <option key={course.value} value={course.value}>
                      {course.tr}
                    </option>
                  ))}
                </select>

                {selectedCourse && (
                  <p className="mt-2 text-xs text-neutral-500">
                    İngilizce: {selectedCourse.en}
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium">Ders kodu</label>
                <input
                  disabled={Boolean(createdContentId)}
                  value={courseCode}
                  onChange={(event) => setCourseCode(event.target.value)}
                  className={inputClass}
                  placeholder="MAT101"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Dönem</label>
                <input
                  required
                  disabled={Boolean(createdContentId)}
                  value={semester}
                  onChange={(event) => setSemester(event.target.value)}
                  className={inputClass}
                  placeholder="2026-2027 Güz"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Veriliş tarihi</label>
                <input
                  required
                  disabled={Boolean(createdContentId)}
                  type="date"
                  value={assignedAt}
                  onChange={(event) => setAssignedAt(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Son teslim tarihi
                </label>
                <input
                  disabled={Boolean(createdContentId)}
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Ödev durumu</label>
                <select
                  disabled={Boolean(createdContentId)}
                  value={assignmentStatus}
                  onChange={(event) =>
                    setAssignmentStatus(
                      event.target.value as
                        | "completed"
                        | "in-progress"
                        | "upcoming"
                    )
                  }
                  className={inputClass}
                >
                  <option value="upcoming">Başlanmadı</option>
                  <option value="in-progress">Devam ediyor</option>
                  <option value="completed">Tamamlandı</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm font-medium">
                  Ödev PDF dosyası
                </label>

                <div className="mt-2 rounded-xl border border-dashed border-black/[0.15] p-5 dark:border-white/[0.15]">
                  {!pdfFile ? (
                    <label className="flex cursor-pointer flex-col items-center gap-3 text-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#a7e4c1]/15 text-[#6aaf86]">
                        <FileUp className="h-6 w-6" />
                      </span>
                      <span className="text-sm font-medium">
                        PDF dosyası seç
                      </span>
                      <span className="text-xs text-neutral-500">
                        PDF formatı · Maksimum 4 MB
                      </span>
                      <input
                        type="file"
                        accept=".pdf,application/pdf"
                        disabled={Boolean(createdContentId)}
                        className="sr-only"
                        onChange={(event) =>
                          handlePdfChange(event.target.files?.[0] ?? null)
                        }
                      />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#a7e4c1]/15 text-[#6aaf86]">
                          <FileText className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {pdfFile.name}
                          </p>
                          <p className="text-xs text-neutral-500">
                            {(pdfFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>

                      {!createdContentId && (
                        <button
                          type="button"
                          onClick={() => setPdfFile(null)}
                          className="rounded-lg p-2 text-neutral-500 transition hover:bg-red-500/10 hover:text-red-500"
                          aria-label="PDF dosyasını kaldır"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <p className="mt-2 text-xs text-neutral-500">
                  PDF, ödev kaydedildikten sonra özel Blob deposuna yüklenir.
                  Yayınlanan ödevlerin dosyaları ziyaretçiler tarafından indirilebilir.
                </p>
              </div>
            </div>
          </section>
        )}

        {type === "BLOG" && (
          <section className={sectionClass}>
            <h2 className="font-semibold">Blog bilgileri</h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">
                  Kategori (Türkçe)
                </label>
                <input
                  required
                  value={categoryTr}
                  onChange={(event) => setCategoryTr(event.target.value)}
                  className={inputClass}
                  placeholder="Yapay Zekâ"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Category (English)
                </label>
                <input
                  required
                  value={categoryEn}
                  onChange={(event) => setCategoryEn(event.target.value)}
                  className={inputClass}
                  placeholder="Artificial Intelligence"
                />
              </div>
            </div>
          </section>
        )}

        {type === "RESEARCH" && (
          <section className={sectionClass}>
            <h2 className="font-semibold">Araştırma bilgileri</h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">
                  Kategori (Türkçe)
                </label>
                <input
                  required
                  value={categoryTr}
                  onChange={(event) => setCategoryTr(event.target.value)}
                  className={inputClass}
                  placeholder="Bilgisayar Bilimleri"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Category (English)
                </label>
                <input
                  required
                  value={categoryEn}
                  onChange={(event) => setCategoryEn(event.target.value)}
                  className={inputClass}
                  placeholder="Computer Science"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Araştırma tarihi
                </label>
                <input
                  required
                  type="date"
                  value={researchDate}
                  onChange={(event) => setResearchDate(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Araştırma türü
                </label>
                <input
                  required
                  value={researchType}
                  onChange={(event) => setResearchType(event.target.value)}
                  className={inputClass}
                  placeholder="Literatür incelemesi"
                />
              </div>
            </div>
          </section>
        )}

        <section className={sectionClass}>
          <h2 className="font-semibold">İçerik metni</h2>
          <p className="mt-1 text-xs text-neutral-500">
            Türkçe ve İngilizce içerik metinlerini buraya girebilirsin.
            Ödev PDF dosyaları ayrıca yüklenebilir.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">
                İçerik (Türkçe)
              </label>
              <textarea
                required
                disabled={Boolean(createdContentId)}
                value={bodyTr}
                onChange={(event) => setBodyTr(event.target.value)}
                className={inputClass}
                rows={10}
                placeholder="İçeriğini buraya yaz..."
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Content (English)
              </label>
              <textarea
                required
                disabled={Boolean(createdContentId)}
                value={bodyEn}
                onChange={(event) => setBodyEn(event.target.value)}
                className={inputClass}
                rows={10}
                placeholder="Write your content here..."
              />
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">
                Etiketler (Türkçe)
              </label>
              <input
                disabled={Boolean(createdContentId)}
                value={tagsTr}
                onChange={(event) => setTagsTr(event.target.value)}
                className={inputClass}
                placeholder="Matematik, Python, Yapay Zekâ"
              />
              <p className="mt-2 text-xs text-neutral-500">
                Etiketleri virgülle ayır.
              </p>
            </div>

            <div>
              <label className="text-sm font-medium">
                Tags (English)
              </label>
              <input
                disabled={Boolean(createdContentId)}
                value={tagsEn}
                onChange={(event) => setTagsEn(event.target.value)}
                className={inputClass}
                placeholder="Mathematics, Python, AI"
              />
              <p className="mt-2 text-xs text-neutral-500">
                Separate tags with commas.
              </p>
            </div>
          </div>
        </section>

        <section
          className={`${sectionClass} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}
        >
          <div>
            <p className="text-sm font-medium">Yayın ayarları</p>
            <p className="mt-1 text-xs text-neutral-500">
              İçeriği taslak olarak kaydedebilir veya doğrudan yayımlayabilirsin.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={loading || Boolean(createdContentId)}
              onClick={() => setPublicationStatus("DRAFT")}
              className={`inline-flex h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium transition disabled:opacity-50 ${
                publicationStatus === "DRAFT"
                  ? "border-[#6aaf86] bg-[#a7e4c1]/10"
                  : "border-black/[0.1] hover:bg-black/[0.03] dark:border-white/[0.1]"
              }`}
            >
              Taslak
            </button>

            <button
              type="button"
              disabled={loading || Boolean(createdContentId)}
              onClick={() => setPublicationStatus("PUBLISHED")}
              className={`inline-flex h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium transition disabled:opacity-50 ${
                publicationStatus === "PUBLISHED"
                  ? "border-[#6aaf86] bg-[#a7e4c1]/10"
                  : "border-black/[0.1] hover:bg-black/[0.03] dark:border-white/[0.1]"
              }`}
            >
              Yayında
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#1d3930] px-5 text-sm font-medium text-white transition hover:bg-[#294b3e] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#a7e4c1] dark:text-[#14271e]"
            >
              <Save className="h-4 w-4" />
              {loading
                ? "Kaydediliyor..."
                : createdContentId
                  ? "PDF yüklemesini yeniden dene"
                  : "Kaydet"}
            </button>
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="rounded-xl border border-[#6aaf86]/30 bg-[#a7e4c1]/10 px-4 py-3 text-sm text-[#4b956b]"
          >
            {success}
          </div>
        )}
      </form>
    </div>
  );
}
