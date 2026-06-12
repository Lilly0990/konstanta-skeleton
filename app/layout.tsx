import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Konstanta OÜ — Skeleton",
  description: "Структурний скелет лендінгу (без дизайну). Плейсхолдер-контент.",
};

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
