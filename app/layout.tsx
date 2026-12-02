import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://pajara-news.pajarastd.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Pajara News — Wawasan, Ide, dan Inspirasi",
    template: "%s | Pajara News",
  },

  description:
    "Portal edukasi dan berita Pajara Studio. Temukan wawasan, tutorial, tips desain, teknologi, bisnis, dan kreativitas.",

  applicationName: "Pajara News",

  authors: [
    {
      name: "Muhamad Rijik Rifa'i",
    },
  ],

  creator: "Muhamad Rijik Rifa'i",
  publisher: "Pajara Studio",

  verification: {
    google: "bf5igmY7oAVkRVqJ0qISDIzdQidiyKJWV3qoK739u90",
  },

  alternates: {
    canonical: siteUrl,
  },

  keywords: [
    "Pajara News",
    "Pajara Studio",
    "berita",
    "edukasi",
    "desain grafis",
    "kreativitas",
    "bisnis",
    "teknologi",
    "tutorial desain",
    "wawasan digital",
  ],

  openGraph: {
    type: "website",
    siteName: "Pajara News",
    url: siteUrl,
    title: "Pajara News — Wawasan, Ide, dan Inspirasi",
    description:
      "Berita, edukasi, dan inspirasi untuk terus bertumbuh di dunia digital.",
    locale: "id_ID",
    images: [
      {
        url: "/icon-192.png",
        width: 192,
        height: 192,
        alt: "Pajara News",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pajara News — Wawasan, Ide, dan Inspirasi",
    description:
      "Berita, edukasi, dan inspirasi untuk terus bertumbuh di dunia digital.",
    images: ["/icon-192.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f4ee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        {children}

        <Script
          src="https://pajara-connect-widget.pages.dev/pajara-connect.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
