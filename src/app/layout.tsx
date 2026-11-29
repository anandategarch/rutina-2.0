import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import { editorialFont } from "@/components/rutina-mobile/serif";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

/* Tipografi v5.0 "Bento Sunrise" (pedoman skill UI UX Pro Max,
   typography.csv #13 "Friendly SaaS"):
   · Plus Jakarta Sans — SEKELUARGA (display + body), diimpor sekali
     sebagai instance bersama editorialFont → --font-jakarta
   · Geist Mono — angka teknis → --font-geist-mono */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rutina — Kebiasaan, Jurnal & Petualangan XP",
  description:
    "Rutina 2.0: aplikasi kebiasaan utuh dengan dasbor bento, misi berhadiah XP, jurnal hangat, dan statistik gamified — dalam bahasa visual bento sunrise yang hangat.",
  keywords: [
    "Rutina",
    "aplikasi mobile",
    "habit tracker",
    "kebiasaan",
    "jurnal",
    "bento grid",
    "bento sunrise",
    "amber",
    "habit green",
    "dasbor bento",
    "tipografi modern",
    "mood tracker",
    "statistik kebiasaan",
    "XP",
    "gamifikasi",
    "shadcn/ui",
    "Motion",
    "anime.js",
    "animasi",
  ],
  authors: [{ name: "Rutina" }],
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon-192.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Rutina",
  },
  openGraph: {
    title: "Rutina — Kebiasaan, Jurnal & Petualangan XP",
    description:
      "Rutinitas harian, jurnal hangat, dan statistik mingguan dalam bahasa visual bento sunrise yang hangat.",
    siteName: "Rutina",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  /* Keyboard virtual mengubah ukuran viewport agar konten tetap terlihat
     (interactive-widget) — panduan modern web. */
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#14110C" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${editorialFont.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors closeButton position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
