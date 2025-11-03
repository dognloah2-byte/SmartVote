// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

// 🧭 (اختياري) إعداد ميتاداتا للصفحة
export const metadata: Metadata = {
  title: "SmartVote",
  description: "E-voting system using Next.js",
};

// 🧩 ⬅️ مكون React يجب أن يكون هو التصدير الافتراضي
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
