
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import ThemeProvider from "@/components/providers/theme-provider";
import LanguageProvider from "@/components/providers/language-provider";
import AdminShortcut from "@/components/admin/admin-shortcut";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Görkem Altun | Personal Academic Portfolio",
    template: "%s | Görkem Altun",
  },
  description:
    "Görkem Altun'un matematik, bilgisayar bilimleri, teknoloji ve yapay zeka üzerine araştırmaları, akademik çalışmaları ve kişisel yazıları.",
  applicationName: "Görkem Altun",
  keywords: [
    "Görkem Altun",
    "Mathematics",
    "Computer Science",
    "Artificial Intelligence",
    "Research",
    "Technology",
    "Academic Portfolio",
  ],
  authors: [{ name: "Görkem Altun" }],
  creator: "Görkem Altun",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Görkem Altun",
    title: "Görkem Altun | Personal Academic Portfolio",
    description:
      "Matematik, bilgisayar bilimleri, teknoloji ve araştırma.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f2" },
    { media: "(prefers-color-scheme: dark)", color: "#171c19" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ThemeProvider>
          <LanguageProvider>
            <AdminShortcut />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
