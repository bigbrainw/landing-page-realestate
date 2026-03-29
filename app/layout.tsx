import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "宅閱｜台灣房產沉浸式導覽與行銷工具",
  description:
    "室內街景式虛擬導覽、房源行銷頁與裝潢風格預覽（規劃中），幫助買方更快理解空間動線，提升詢問與成交機會。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
