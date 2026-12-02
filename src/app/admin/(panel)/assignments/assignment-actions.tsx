
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, LoaderCircle, Trash2 } from "lucide-react";

export default function AssignmentActions({
  contentId,
}: {
  contentId: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      "Bu ödevi silmek istediğine emin misin? Ödeve bağlı dosyalar da silinecek. Bu işlem geri alınamaz.",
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
        throw new Error(result.error || "Ödev silinemedi.");
      }

      setMessage(result.warning || result.message || "Ödev silindi.");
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
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`/admin/content/${contentId}/edit`}
        className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 text-xs font-medium text-gray-700 transition hover:border-gray-300 hover:bg-white"
      >
        Düzenle
        <ArrowUpRight size={14} />
      </a>

      <button
        type="button"
        onClick={handleDelete}
        disabled={loading}
        className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <LoaderCircle size={14} className="animate-spin" />
        ) : (
          <Trash2 size={14} />
        )}
        {loading ? "Siliniyor..." : "Sil"}
      </button>

      {message && (
        <p
          role="status"
          className="w-full text-xs text-gray-500 sm:w-auto"
        >
          {message}
        </p>
      )}
    </div>
  );
}
