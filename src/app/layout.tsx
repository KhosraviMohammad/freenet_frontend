import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "فری‌نت - هر تعامل، یک اینترنت هدیه!",
  description: "راهکار نوآورانه تبلیغاتی از لوتوس‌تل - دریافت اینترنت رایگان در ازای تعامل با تبلیغات",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${vazirmatn.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
