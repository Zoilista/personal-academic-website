
import type { ReactNode } from "react";

export const metadata = {
  title: "Admin Panel",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f5f5f2] text-[#1d3930] dark:bg-[#111713] dark:text-[#f5f5f2]">
      {children}
    </div>
  );
}
