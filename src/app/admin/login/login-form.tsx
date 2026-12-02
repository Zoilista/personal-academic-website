
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, ArrowRight, LoaderCircle } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Giriş başarısız.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Bir bağlantı hatası oluştu. Tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-[420px]">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#a7e4c1]/30 bg-[#a7e4c1]/10">
            <LockKeyhole className="h-6 w-6 text-[#6aaf86]" />
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#6aaf86]">
            Private Workspace
          </p>

          <h1 className="text-3xl font-semibold tracking-tight">
            Yönetici Girişi
          </h1>

          <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
            Devam etmek için yönetici hesabınızla giriş yapın.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-black/[0.08] bg-white p-7 shadow-sm dark:border-white/[0.08] dark:bg-white/[0.03] sm:p-8"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-sm font-medium"
              >
                Kullanıcı adı
              </label>

              <input
                id="username"
                type="text"
                autoComplete="username"
                required
                maxLength={100}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Kullanıcı adınız"
                className="h-12 w-full rounded-xl border border-black/10 bg-transparent px-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#6aaf86] focus:ring-2 focus:ring-[#a7e4c1]/20 dark:border-white/10"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
              >
                Şifre
              </label>

              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                maxLength={200}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Şifreniz"
                className="h-12 w-full rounded-xl border border-black/10 bg-transparent px-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#6aaf86] focus:ring-2 focus:ring-[#a7e4c1]/20 dark:border-white/10"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !username.trim() || !password}
            className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1d3930] text-sm font-medium text-white transition hover:bg-[#294b3e] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#a7e4c1] dark:text-[#14271e] dark:hover:bg-[#91d6af]"
          >
            {loading ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Giriş yapılıyor...
              </>
            ) : (
              <>
                Giriş Yap
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <p className="mt-7 text-center text-xs text-neutral-500">
          Bu alan yalnızca yetkili yönetici erişimi içindir.
        </p>
      </div>
    </main>
  );
}
