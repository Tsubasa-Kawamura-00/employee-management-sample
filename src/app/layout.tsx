import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "従業員情報 管理ソフト",
  description: "物流コンプライアンス一元管理システム",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="h-full bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
