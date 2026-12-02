
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

export default function ResearchActions({
  contentId,
}: {
  contentId: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      "Bu araştırmayı silmek istediğine emin misin? İlişkili dosyalar da silinecek. Bu işlem geri alınamaz.",
    );

    if (!confirmed) return;

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`/api/admin/content/${contentId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Araştırma silinemedi.");
      }

      setMessage(
        result.warning || result.message || "Araştırma silindi.",
      );

      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Silme işlemi sırasında bir hata oluştu.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2">
      <Link
        href={`/admin/content/${contentId}/edit`}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] px-3 text-xs font-medium transition hover:border-[#6aaf86] dark:border-white/[0.1]"
      >
        <Pencil className="h-3.5 w-3.5" />
        Düzenle
      </Link>

      <button
        type="button"
        onClick={handleDelete}
        disabled={loading}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-red-200 px-3 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Trash2 className="h-3.5 w-3.5" />
        )}
        {loading ? "Siliniyor..." : "Sil"}
      </button>

      {message && (
        <p role="status" className="w-full text-xs text-neutral-500">
          {message}
        </p>
      )}
    </div>
  );
}
