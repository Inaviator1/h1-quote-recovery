import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://h1quoterecovery.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "H1 Quote Recovery | Dead-Quote Recovery for High-Ticket Trades",
  description:
    "H1 Quote Recovery recovers 30- to 90-day unsold estimates for $3M–$25M HVAC, roofing, pool, solar, and commercial electrical contractors in California’s Central Valley.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "H1 Quote Recovery",
    description:
      "H1 Quote Recovery recovers 30- to 90-day unsold estimates for $3M–$25M HVAC, roofing, pool, solar, and commercial electrical contractors in California’s Central Valley.",
    url: siteUrl,
    siteName: "H1 Quote Recovery",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "H1 Quote Recovery",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/images/brand/h1-mark-light.svg" />
      </head>
      <body className={`${newsreader.variable} ${sourceSans.variable}`}>{children}</body>
    </html>
  );
}
