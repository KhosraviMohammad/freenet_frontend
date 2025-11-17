import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import ReduxProvider from "@/providers/ReduxProvider";
import MUIProvider from "@/providers/MUIProvider";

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
      <body className="antialiased" style={{ fontFamily: 'IRANSansX' }}>
        <ReduxProvider>
          <MUIProvider>
            {children}
            <Toaster />
          </MUIProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
