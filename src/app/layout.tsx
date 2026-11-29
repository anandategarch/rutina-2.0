import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import {
  bodyFont,
  editorialFont,
} from "@/components/rutina-mobile/serif";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

/* Tipografi v6.0 "Sunrise Clay" (pedoman skill UI UX Pro Max,
   typography.csv #95 "Claymorphism Mobile (Nunito + DM Sans)" —
   profil Habit Tracker):
   · Nunito 600–900 — DISPLAY (editorialFont → --font-nunito);
     heading selalu ≥700, identitas 800.
   · DM Sans 400–700 — BODY (bodyFont → --font-dm-sans).
   · Geist Mono — angka teknis → --font-geist-mono.
   Semua font SELF-HOST via next/font/local (berkas di src/fonts/, hasil
   scripts/fetch-fonts.py) — memutus ketergantungan jaringan ke Google
   Fonts saat build & menghindari flake replacer Turbopack
   (vercel/next.js#99114, "queries have exactly one entry"). */
const geistMono = localFont({
  src: [
    {
      path: "../fonts/geist-mono-var-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rutina — Kebiasaan, Jurnal & Petualangan XP",
  description:
    "Rutina 2.0: aplikasi kebiasaan utuh dengan dasbor bento clay, misi berhadiah XP, jurnal hangat, dan statistik gamified — dalam bahasa visual sunrise clay yang hangat.",
  keywords: [
    "Rutina",
    "aplikasi mobile",
    "habit tracker",
    "kebiasaan",
    "jurnal",
    "bento grid",
    "sunrise clay",
    "bento sunrise",
    "amber",
    "habit green",
    "dasbor bento",
    "tipografi Nunito",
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
      "Rutinitas harian, jurnal hangat, dan statistik mingguan dalam bahasa visual sunrise clay yang hangat.",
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
    { media: "(prefers-color-scheme: light)", color: "#FFFBEB" },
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
        className={`${editorialFont.variable} ${bodyFont.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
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
