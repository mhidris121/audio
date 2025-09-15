import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "C'XER - 3D Audio Library | Spatial Sound Experiences",
  description: "Immersive 3D audio library curated by MH IDRIS. Stream spatial audio, experience binaural sound, and download high-quality 3D audio files. Explore the future of sound with C'XER.",
  keywords: ["3D audio", "spatial audio", "binaural", "audio library", "sound design", "spatial sound", "immersive audio", "MH IDRIS", "Web Audio API", "HRTF"],
  authors: [{ name: "MH IDRIS" }],
  creator: "MH IDRIS",
  publisher: "C'XER",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "C'XER - 3D Audio Library",
    description: "Immersive 3D audio experiences with spatial sound and binaural audio curated by MH IDRIS",
    url: "https://cxer.example.com",
    siteName: "C'XER",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "C'XER 3D Audio Library",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "C'XER - 3D Audio Library",
    description: "Immersive 3D audio experiences with spatial sound",
    images: ["/og-image.jpg"],
    creator: "@mhidris",
  },
  alternates: {
    canonical: "https://cxer.example.com",
  },
  other: {
    "twitter:creator": "@mhidris",
    "twitter:site": "@cxer_audio",
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'icon', url: '/logo.svg', type: 'image/svg+xml' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
