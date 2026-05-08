import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "@/app/globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ToasterProvider } from "@/components/ui/toaster-provider";
import { APP_NAME } from "@/lib/constants";

const bodyFont = Manrope({
  subsets: ["latin", "vietnamese"],
  variable: "--font-body"
});

const displayFont = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: `${APP_NAME} | Đặt xe ghép và bao xe cao cấp`,
  description:
    "Nền tảng đặt xe ghép và bao xe liên tỉnh với trải nghiệm hiện đại, vận hành rõ ràng và sẵn sàng mở rộng production."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <div className="app-background" />
        <Header />
        {children}
        <Footer />
        <ToasterProvider />
      </body>
    </html>
  );
}
