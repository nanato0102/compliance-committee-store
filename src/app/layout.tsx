import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "コンプライアンス委員会販売部 | 公式対策資材調達ポータル（デモ）",
  description:
    "健全な職場環境と飲み会の秩序を、物理グッズで守る。コンプライアンス委員会販売部による公式対策資材（ジョークグッズ）調達デモサイト。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F7F7F5] text-[#111827] antialiased selection:bg-[#1B2A4A] selection:text-white">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
