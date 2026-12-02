
"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Save,
  FileText,
  FileUp,
  X,
  LoaderCircle,
} from "lucide-react";

type ContentType = "ASSIGNMENT" | "BLOG" | "RESEARCH";
type PublicationStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
type AssignmentStatus = "completed" | "in-progress" | "upcoming";

type ContentFile = {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
};

type ContentRecord = {
  id: string;
  slug: string;
  type: ContentType;
  status: PublicationStatus;
  featured: boolean;
  translations: Record<string, unknown>;
  files: ContentFile[];
};

type Translation = {
  title: string;
  description: string;
  category: string;
  course: string;
  tags: string[];
  body: string;
};

const inputClass =
  "mt-2 w-full rounded-xl border border-black/[0.08] bg-transparent px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#6aaf86] dark:border-white/[0.1]";

const sectionClass =
  "rounded-2xl border border-black/[0.07] bg-white p-6 dark:border-white/[0.08] dark:bg-white/[0.03]";

const courses = [
  { value: "Analiz 1", label: "Analiz 1" },
  { value: "Calculus I", label: "Calculus I" },
  { value: "Soyut Matematik 1", label: "Soyut Matematik 1" },
  { value: "Abstract Mathematics I", label: "Abstract Mathematics I" },
  { value: "Lineer Cebir 1", label: "Lineer Cebir 1" },
  { value: "Linear Algebra I", label: "Linear Algebra I" },
  { value: "Bilgisayarlı Programlama", label: "Bilgisayarlı Programlama" },
  { value: "Computer Programming", label: "Computer Programming" },
  { value: "Temel Bilgisayar Teknolojileri", label: "Temel Bilgisayar Teknolojileri" },
  { value: "Basic Computer Technologies", label: "Basic Computer Technologies" },
  { value: "Geometri 1", label: "Geometri 1" },
  { value: "Geometry I", label: "Geometry I" },
  { value: "Üniversite Hayatına Giriş", label: "Üniversite Hayatına Giriş" },
  { value: "Introduction to University Life", label: "Introduction to University Life" },
  { value: "Akademik Yazım", label: "Akademik Yazım" },
  { value: "Academic Writing", label: "Academic Writing" },
];


function getObject(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function getString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function getArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function readTranslation(
  translations: Record<string, unknown>,
  language: "tr" | "en",
  type: ContentType,
): Translation {
  const root = getObject(translations[language]);
  const content = getArray(root.content);
  const firstBlock = getObject(content[0]);

  const description =
    type === "BLOG"
      ? getString(root.excerpt)
      : type === "RESEARCH"
        ? getString(root.subtitle)
        : getString(root.description);

  const body =
    type === "RESEARCH"
      ? ""
      : firstBlock.type === "paragraph"
        ? getString(firstBlock.text)
        : "";

  return {
    title: getString(root.title),
    description,
    category: getString(root.category),
    course: getString(root.course),
    tags: getArray(root.tags),
    body,
  };
}

function getDate(value: unknown): string {
  if (typeof value !== "string" || !value) return "";
  return value.slice(0, 10);
}

function getResearchBody(
  sections: unknown,
  language: "tr" | "en",
): string {
  if (!Array.isArray(sections)) return "";

  return sections
    .map((section) => {
      const sectionObject = getObject(section);
      const translations = getObject(sectionObject.translations);
      const translation = getObject(translations[language]);
      const paragraphs = getArray(translation.paragraphs);
      return paragraphs.join("\n\n");
    })
    .filter(Boolean)
    .join("\n\n");
}

export default function EditContentPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;

  const [content, setContent] = useState<ContentRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [type, setType] = useState<ContentType>("ASSIGNMENT");
  const [publicationStatus, setPublicationStatus] =
    useState<PublicationStatus>("DRAFT");
  const [featured, setFeatured] = useState(false);

  const [titleTr, setTitleTr] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [slug, setSlug] = useState("");
  const [descriptionTr, setDescriptionTr] = useState("");
  const [descriptionEn, setDescriptionEn] = useState("");
  const [bodyTr, setBodyTr] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [tagsTr, setTagsTr] = useState("");
  const [tagsEn, setTagsEn] = useState("");

  const [courseTr, setCourseTr] = useState("");
  const [courseEn, setCourseEn] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [semester, setSemester] = useState("");
  const [assignedAt, setAssignedAt] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [completedAt, setCompletedAt] = useState("");
  const [assignmentStatus, setAssignmentStatus] =
    useState<AssignmentStatus>("upcoming");

  const [categoryTr, setCategoryTr] = useState("");
  const [categoryEn, setCategoryEn] = useState("");
  const [researchDate, setResearchDate] = useState("");
  const [researchType, setResearchType] = useState("");
  const [researchSections, setResearchSections] = useState<unknown[]>([]);
  const [researchReferences, setResearchReferences] = useState<{
    tr: string[];
    en: string[];
  }>({ tr: [], en: [] });

  const [pdfFile, setPdfFile] = useState<File | null>(null);

  useEffect(() => {
    let active = true;

    async function loadContent() {
      try {
        const response = await fetch(`/api/admin/content/${id}`, {
          cache: "no-store",
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "İçerik yüklenemedi.");
        }

        const record = result.content as ContentRecord;
        if (!active) return;

        const translations = getObject(record.translations);
        const tr = readTranslation(translations, "tr", record.type);
        const en = readTranslation(translations, "en", record.type);

        setContent(record);
        setType(record.type);
        setPublicationStatus(record.status);
        setFeatured(record.featured);
        setSlug(record.slug);

        setTitleTr(tr.title);
        setTitleEn(en.title);
        setDescriptionTr(tr.description);
        setDescriptionEn(en.description);
        setBodyTr(
          record.type === "RESEARCH"
            ? getResearchBody(getObject(record.translations).sections, "tr")
            : tr.body,
        );
        setBodyEn(
          record.type === "RESEARCH"
            ? getResearchBody(getObject(record.translations).sections, "en")
            : en.body,
        );
        setTagsTr(tr.tags.join(", "));
        setTagsEn(en.tags.join(", "));
        setCourseTr(tr.course);
        setCourseEn(en.course);

        setCourseCode(getString(translations.courseCode));
        setSemester(getString(translations.semester));
        setAssignedAt(getDate(translations.assignedAt));
        setDueDate(getDate(translations.dueDate));
        setCompletedAt(getDate(translations.completedAt));

        const rawAssignmentStatus = translations.status;
        if (
          rawAssignmentStatus === "completed" ||
          rawAssignmentStatus === "in-progress" ||
          rawAssignmentStatus === "upcoming"
        ) {
          setAssignmentStatus(rawAssignmentStatus);
        }

        setCategoryTr(tr.category);
        setCategoryEn(en.category);
        setResearchDate(getDate(translations.date));
        setResearchType(getString(getObject(translations.tr).type));
        setResearchSections(
          Array.isArray(translations.sections) ? translations.sections : [],
        );

        const references = getObject(translations.references);
        setResearchReferences({
          tr: getArray(references.tr),
          en: getArray(references.en),
        });
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "İçerik yüklenemedi.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (id) void loadContent();

    return () => {
      active = false;
    };
  }, [id]);

  async function handlePdfUpload() {
    if (!pdfFile || !content) return;

    if (!pdfFile.name.toLowerCase().endsWith(".pdf")) {
      throw new Error("Yalnızca PDF dosyası yükleyebilirsin.");
    }

    if (pdfFile.size === 0 || pdfFile.size > 4 * 1024 * 1024) {
      throw new Error("PDF dosyası boş olamaz ve en fazla 4 MB olabilir.");
    }

    const formData = new FormData();
    formData.append("file", pdfFile);

    const response = await fetch(`/api/admin/content/${content.id}/files`, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "PDF yüklenemedi.");
    }
  }

  function buildPayload() {
    const common = {
      type,
      slug: slug.trim(),
      publicationStatus,
      featured,
    };

    if (type === "ASSIGNMENT") {
      return {
        ...common,
        semester,
        assignedAt,
        ...(courseCode.trim() ? { courseCode: courseCode.trim() } : {}),
        ...(dueDate ? { dueDate } : {}),
        ...(completedAt ? { completedAt } : {}),
        status: assignmentStatus,
        translations: {
          tr: {
            title: titleTr.trim(),
            description: descriptionTr.trim(),
            course: courseTr.trim(),
            tags: tagsTr.split(",").map((tag) => tag.trim()).filter(Boolean),
            content: [{ type: "paragraph", text: bodyTr.trim() }],
          },
          en: {
            title: titleEn.trim(),
            description: descriptionEn.trim(),
            course: courseEn.trim(),
            tags: tagsEn.split(",").map((tag) => tag.trim()).filter(Boolean),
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
            tags: tagsTr.split(",").map((tag) => tag.trim()).filter(Boolean),
            content: [{ type: "paragraph", text: bodyTr.trim() }],
          },
          en: {
            title: titleEn.trim(),
            excerpt: descriptionEn.trim(),
            category: categoryEn.trim(),
            tags: tagsEn.split(",").map((tag) => tag.trim()).filter(Boolean),
            content: [{ type: "paragraph", text: bodyEn.trim() }],
          },
        },
      };
    }

    return {
      ...common,
      date: researchDate,
      sections: researchSections,
      references: researchReferences,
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!titleTr.trim() || !titleEn.trim()) {
      setError("Türkçe ve İngilizce başlıkları doldurmalısın.");
      return;
    }

    if (!slug.trim()) {
      setError("URL adresi boş olamaz.");
      return;
    }

    if (!bodyTr.trim() || !bodyEn.trim()) {
      setError("Türkçe ve İngilizce içerik metinlerini doldurmalısın.");
      return;
    }

    if (type === "ASSIGNMENT" && (!semester.trim() || !assignedAt)) {
      setError("Ödev dönemi ve veriliş tarihi zorunludur.");
      return;
    }

    if (type === "RESEARCH" && !researchDate) {
      setError("Araştırma tarihi zorunludur.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/admin/content/${id}`, {
        method: "PATCH",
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
                  `${item.field}: ${item.message}`,
              )
              .join(" | ")
          : "";

        throw new Error(
          details
            ? `${result.error} ${details}`
            : result.error || "İçerik güncellenemedi.",
        );
      }

      if (pdfFile) {
        await handlePdfUpload();
      }

      setSuccess("İçerik başarıyla güncellendi.");
      router.push("/admin/content");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Bir hata oluştu.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-neutral-500">
        <LoaderCircle className="h-5 w-5 animate-spin" />
        İçerik yükleniyor...
      </div>
    );
  }

  if (!content) {
    return (
      <div>
        <Link href="/admin/content" className="text-sm text-[#6aaf86]">
          <ArrowLeft className="mr-2 inline h-4 w-4" />
          İçeriklere dön
        </Link>
        <p className="mt-6 text-sm text-red-500">
          {error || "İçerik bulunamadı."}
        </p>
      </div>
    );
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
          İçeriği düzenle
        </h1>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          {titleTr || content.slug}
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-7">
        <section className={sectionClass}>
          <h2 className="font-semibold">İçerik türü</h2>
          <p className="mt-1 text-xs text-neutral-500">
            İçerik türü mevcut kayıttan alınır ve burada değiştirilemez.
          </p>
          <div className="mt-4 rounded-xl border border-[#6aaf86] bg-[#a7e4c1]/10 p-4 text-sm font-medium">
            {type === "ASSIGNMENT"
              ? "Ödev"
              : type === "BLOG"
                ? "Blog"
                : "Araştırma"}
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="font-semibold">Temel bilgiler</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">Başlık (Türkçe)</label>
              <input required value={titleTr} onChange={(e) => setTitleTr(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="text-sm font-medium">Title (English)</label>
              <input required value={titleEn} onChange={(e) => setTitleEn(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium">URL adresi (slug)</label>
              <input required value={slug} onChange={(e) => setSlug(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="text-sm font-medium">
                {type === "BLOG" ? "Özet (Türkçe)" : type === "RESEARCH" ? "Alt başlık (Türkçe)" : "Açıklama (Türkçe)"}
              </label>
              <textarea value={descriptionTr} onChange={(e) => setDescriptionTr(e.target.value)} className={inputClass} rows={4} />
            </div>
            <div>
              <label className="text-sm font-medium">
                {type === "BLOG" ? "Excerpt (English)" : type === "RESEARCH" ? "Subtitle (English)" : "Description (English)"}
              </label>
              <textarea value={descriptionEn} onChange={(e) => setDescriptionEn(e.target.value)} className={inputClass} rows={4} />
            </div>
          </div>
        </section>

        {type === "ASSIGNMENT" && (
          <section className={sectionClass}>
            <h2 className="font-semibold">Ödev bilgileri</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Ders (Türkçe)</label>
                <input list="course-options" value={courseTr} onChange={(e) => setCourseTr(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium">Course (English)</label>
                <input list="course-options" value={courseEn} onChange={(e) => setCourseEn(e.target.value)} className={inputClass} />
                <datalist id="course-options">
                  {courses.map((course) => <option key={course.value} value={course.value} />)}
                </datalist>
              </div>
              <div>
                <label className="text-sm font-medium">Ders kodu</label>
                <input value={courseCode} onChange={(e) => setCourseCode(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium">Dönem</label>
                <input required value={semester} onChange={(e) => setSemester(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium">Veriliş tarihi</label>
                <input required type="date" value={assignedAt} onChange={(e) => setAssignedAt(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium">Son teslim tarihi</label>
                <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium">Tamamlanma tarihi</label>
                <input type="date" value={completedAt} onChange={(e) => setCompletedAt(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium">Ödev durumu</label>
                <select value={assignmentStatus} onChange={(e) => setAssignmentStatus(e.target.value as AssignmentStatus)} className={inputClass}>
                  <option value="upcoming">Başlanmadı</option>
                  <option value="in-progress">Devam ediyor</option>
                  <option value="completed">Tamamlandı</option>
                </select>
              </div>
            </div>
          </section>
        )}

        {(type === "BLOG" || type === "RESEARCH") && (
          <section className={sectionClass}>
            <h2 className="font-semibold">
              {type === "BLOG" ? "Blog bilgileri" : "Araştırma bilgileri"}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Kategori (Türkçe)</label>
                <input value={categoryTr} onChange={(e) => setCategoryTr(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium">Category (English)</label>
                <input value={categoryEn} onChange={(e) => setCategoryEn(e.target.value)} className={inputClass} />
              </div>
              {type === "RESEARCH" && (
                <>
                  <div>
                    <label className="text-sm font-medium">Araştırma tarihi</label>
                    <input required type="date" value={researchDate} onChange={(e) => setResearchDate(e.target.value)} className={inputClass} />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Araştırma türü</label>
                    <input value={researchType} onChange={(e) => setResearchType(e.target.value)} className={inputClass} />
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {type !== "RESEARCH" && (
          <section className={sectionClass}>
            <h2 className="font-semibold">İçerik metni</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">İçerik (Türkçe)</label>
                <textarea required value={bodyTr} onChange={(e) => setBodyTr(e.target.value)} className={inputClass} rows={12} />
              </div>
              <div>
                <label className="text-sm font-medium">Content (English)</label>
                <textarea required value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} className={inputClass} rows={12} />
              </div>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Etiketler (Türkçe)</label>
                <input value={tagsTr} onChange={(e) => setTagsTr(e.target.value)} className={inputClass} placeholder="Matematik, Python" />
              </div>
              <div>
                <label className="text-sm font-medium">Tags (English)</label>
                <input value={tagsEn} onChange={(e) => setTagsEn(e.target.value)} className={inputClass} placeholder="Mathematics, Python" />
              </div>
            </div>
          </section>
        )}

        {type === "RESEARCH" && (
          <section className={sectionClass}>
            <h2 className="font-semibold">Araştırma içeriği</h2>
            <p className="mt-2 text-xs text-neutral-500">
              Araştırma bölümleri mevcut kayıt üzerinden korunur. Bu ekranda metin alanlarını değiştirmek, bölüm yapısını değiştirmez.
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">İçerik (Türkçe)</label>
                <textarea required value={bodyTr} onChange={(e) => setBodyTr(e.target.value)} className={inputClass} rows={10} />
              </div>
              <div>
                <label className="text-sm font-medium">Content (English)</label>
                <textarea required value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} className={inputClass} rows={10} />
              </div>
            </div>
          </section>
        )}

        {type === "ASSIGNMENT" && (
          <section className={sectionClass}>
            <h2 className="font-semibold">PDF dosyaları</h2>
            <div className="mt-4 space-y-3">
              {content.files.map((file) => (
                <div key={file.id} className="flex items-center gap-3 rounded-xl border border-black/[0.08] p-3 dark:border-white/[0.1]">
                  <FileText className="h-5 w-5 shrink-0 text-[#6aaf86]" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-neutral-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
              ))}
              {content.files.length === 0 && (
                <p className="text-sm text-neutral-500">Henüz PDF dosyası yüklenmemiş.</p>
              )}
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-black/[0.15] p-5 dark:border-white/[0.15]">
              <label className="flex cursor-pointer items-center gap-3">
                <FileUp className="h-5 w-5 text-[#6aaf86]" />
                <span className="text-sm font-medium">
                  {pdfFile ? pdfFile.name : "Yeni PDF dosyası seç"}
                </span>
                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  className="sr-only"
                  onChange={(e) => setPdfFile(e.target.files?.[0] ?? null)}
                />
              </label>
              {pdfFile && (
                <button type="button" onClick={() => setPdfFile(null)} className="mt-3 inline-flex items-center gap-1 text-xs text-red-500">
                  <X className="h-3 w-3" />
                  Seçimi kaldır
                </button>
              )}
              <p className="mt-2 text-xs text-neutral-500">PDF · Maksimum 4 MB. Yeni dosya mevcut dosyaların yerine değil, yanına eklenir.</p>
            </div>
          </section>
        )}

        <section className={sectionClass}>
          <h2 className="font-semibold">Yayın ayarları</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">Yayın durumu</label>
              <select value={publicationStatus} onChange={(e) => setPublicationStatus(e.target.value as PublicationStatus)} className={inputClass}>
                <option value="DRAFT">Taslak</option>
                <option value="PUBLISHED">Yayımlandı</option>
                <option value="ARCHIVED">Arşiv</option>
              </select>
            </div>
            <label className="flex items-center gap-3 self-end rounded-xl border border-black/[0.08] p-4 text-sm dark:border-white/[0.1]">
              <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="h-4 w-4 accent-[#6aaf86]" />
              Öne çıkan içerik
            </label>
          </div>
        </section>

        {error && (
          <div role="alert" className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        {success && (
          <div role="status" className="rounded-xl border border-[#6aaf86]/30 bg-[#a7e4c1]/10 px-4 py-3 text-sm text-[#4b956b]">
            {success}
          </div>
        )}

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link href="/admin/content" className="inline-flex h-11 items-center justify-center rounded-xl border border-black/[0.1] px-5 text-sm font-medium dark:border-white/[0.1]">
            İptal
          </Link>
          <button type="submit" disabled={saving} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1d3930] px-5 text-sm font-medium text-white transition hover:bg-[#294b3e] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#a7e4c1] dark:text-[#14271e]">
            <Save className="h-4 w-4" />
            {saving ? "Kaydediliyor..." : "Değişiklikleri kaydet"}
          </button>
        </div>
      </form>
    </div>
  );
}
