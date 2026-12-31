import { type Metadata, type Viewport } from "next";
import { Anek_Latin, Geist_Mono } from "next/font/google";

import { GoogleAnalytics, SpeedInsights } from "@/components/analytics";
import { ConsentBanner } from "@/components/consent";
import { StructuredData } from "@/components/seo/StructuredData";
import { siteConfig } from "@/lib/seo/site";
import { organizationSchema, websiteSchema } from "@/lib/seo/structured-data";
import { THEME_SCRIPT } from "@/lib/theme";

import "./globals.css";

// Variable in weight and width: `wdth` is what sets headlines narrow, so it has
// to be requested explicitly. The rupee sign is served separately; see
// the "Orgofin Rupee" faces in globals.css.
const anek = Anek_Latin({
  variable: "--font-anek",
  subsets: ["latin"],
  axes: ["wdth"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title.default,
    template: siteConfig.title.template,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },

  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.title.default,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title.default,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title.default,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.twitterHandle,
  },
  robots: { index: true, follow: true },
};

// Mirrors the `--page` token (browser-chrome config needs the raw value).
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anek.variable} ${geistMono.variable} h-full antialiased`}
      // THEME_SCRIPT sets data-theme before React loads.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="bg-fg text-page sr-only z-[var(--z-skip-link)] px-4 py-2 focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        {children}
        <StructuredData data={[organizationSchema(), websiteSchema()]} />
        {/* Last in the DOM so Tab order matches the banner's visual position at
            the bottom of the viewport. It gates `GoogleAnalytics` below it —
            nothing loads until the visitor accepts. */}
        <ConsentBanner />
        {/* Both are gated on the banner's decision. Speed Insights needs no
            consent legally (no cookies, no personal data) but /privacy promises
            that NO analytics script runs on essential-only — see the component. */}
        <GoogleAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
