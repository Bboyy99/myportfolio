import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const siteUrl = "https://bboyyshredder.vercel.app";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Brandon",
      url: siteUrl,
      jobTitle: "Software Developer",
      sameAs: [
        "https://github.com/Bboyy99",
        "https://github.com/Bboyy99/BboyyShredderGuitarHub",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Brandon Portfolio",
      description:
        "Software developer portfolio featuring production-ready web projects, including Bboyy Shredder Guitar Hub.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-CA",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Brandon | Software Developer",
    template: "%s | Brandon",
  },
  description:
    "Software developer portfolio featuring production-ready web projects, including Bboyy Shredder Guitar Hub.",
  applicationName: "Brandon Portfolio",
  keywords: [
    "Brandon portfolio",
    "software developer",
    "web developer",
    "Next.js portfolio",
    "React projects",
    "Bboyy Shredder",
  ],
  authors: [{ name: "Brandon" }],
  creator: "Brandon",
  publisher: "Brandon",
  alternates: {
    canonical: "/",
  },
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
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"],
    apple: [{ url: "/images/bboyyshredder.jpeg" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_CA",
    title: "Brandon | Software Developer",
    description:
      "Software developer portfolio featuring production-ready web projects, including Bboyy Shredder Guitar Hub.",
    url: "/",
    siteName: "Brandon Portfolio",
    images: [
      {
        url: "/images/bboyyshredder.jpeg",
        width: 1200,
        height: 630,
        alt: "Bboyy Shredder Guitar Hub preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brandon | Software Developer",
    description:
      "Software developer portfolio featuring production-ready web projects, including Bboyy Shredder Guitar Hub.",
    images: ["/images/bboyyshredder.jpeg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9fafb" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
