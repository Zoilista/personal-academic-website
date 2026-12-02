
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

  const [courseTr, setCourseTr] = useState("");
  const [courseEn, setCourseEn] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [semester, setSemester] = useState("");
  const [assignedAt, setAssignedAt] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignmentStatus, setAssignmentStatus] = useState<
    "completed" | "in-progress" | "upcoming"
  >("upcoming");

  const [categoryTr, setCategoryTr] = useState("");
  const [categoryEn, setCategoryEn] = useState("");
  const [researchDate, setResearchDate] = useState("");
  const [researchType, setResearchType] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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
            course: courseTr.trim(),
            tags: splitTags(tagsTr),
            content: [{ type: "paragraph", text: bodyTr.trim() }],
          },
          en: {
            title: titleEn.trim(),
            description: descriptionEn.trim(),
            course: courseEn.trim(),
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!titleTr.trim() || !titleEn.trim()) {
      setError("Türkçe ve İngilizce başlıkları doldurmalısın.");
      return;
    }

    if (!bodyTr.trim() || !bodyEn.trim()) {
      setError("Türkçe ve İngilizce içerik metinlerini doldurmalısın.");
      return;
    }

    if (type === "ASSIGNMENT" && (!semester.trim() || !assignedAt)) {
      setError("Dönem ve veriliş tarihi alanları zorunludur.");
      return;
    }

    if (type === "RESEARCH" && !researchDate) {
      setError("Araştırma tarihini girmelisin.");
      return;
    }

    setLoading(true);

    try {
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
                  className={`rounded-xl border p-4 text-left transition ${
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
              <div>
                <label className="text-sm font-medium">
                  Ders adı (Türkçe)
                </label>
                <input
                  required
                  value={courseTr}
                  onChange={(event) => setCourseTr(event.target.value)}
                  className={inputClass}
                  placeholder="Soyut Matematik"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Course name (English)
                </label>
                <input
                  required
                  value={courseEn}
                  onChange={(event) => setCourseEn(event.target.value)}
                  className={inputClass}
                  placeholder="Abstract Mathematics"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Ders kodu</label>
                <input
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
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Ödev durumu</label>
                <select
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
            Şimdilik metin içeriği destekleniyor. Daha sonra dosya ve diğer
            içerik bloklarını ekleyeceğiz.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">
                İçerik (Türkçe)
              </label>
              <textarea
                required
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

        <section className={`${sectionClass} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}>
          <div>
            <p className="text-sm font-medium">Yayın ayarları</p>
            <p className="mt-1 text-xs text-neutral-500">
              İçeriği taslak olarak kaydedebilir veya doğrudan yayımlayabilirsin.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={loading}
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
              disabled={loading}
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
              {loading ? "Kaydediliyor..." : "Kaydet"}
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
