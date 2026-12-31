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
  title: "H1 Quote Recovery | Estimate Follow-Up for Growing Contractors",
  description:
    "H1 Quote Recovery follows up on the estimates that went quiet for busy contractors who sell big-ticket work, from HVAC and roofing to pools, solar, and electrical, in California’s Central Valley.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "H1 Quote Recovery | Estimate Follow-Up for Growing Contractors",
    description:
      "H1 Quote Recovery follows up on the estimates that went quiet for busy contractors who sell big-ticket work, from HVAC and roofing to pools, solar, and electrical, in California’s Central Valley.",
    url: siteUrl,
    siteName: "H1 Quote Recovery",
    images: [
      {
        url: "/og-h1-v3.png",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "H1 Quote Recovery | Estimate Follow-Up for Growing Contractors",
    images: ["/og-h1-v3.png"],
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
        <link rel="icon" type="image/svg+xml" href="/images/brand/h1-mark-light-v2.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon-v2.png" />
      </head>
      <body className={`${newsreader.variable} ${sourceSans.variable}`}>{children}</body>
    </html>
  );
}
