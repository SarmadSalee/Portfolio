import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sarmad-dev-portfolio.vercel.app";

const TITLE = "Sarmad Saleem | Full Stack Developer & AI Automation";
const DESCRIPTION =
  "Senior Full Stack Developer building SaaS, CRM/ERP and AI automation with React, Angular, Node.js, Laravel, Shopify, n8n and GoHighLevel. Based in Karachi.";
const OG_IMAGE = {
  url: "/og-cover.png",
  width: 1200,
  height: 630,
  alt: "Sarmad Saleem, Senior Full Stack Developer: SaaS, AI automation, n8n and GoHighLevel",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Sarmad Saleem",
  },
  description: DESCRIPTION,
  keywords: [
    "Sarmad Saleem",
    "Full Stack Developer Karachi",
    "SaaS Developer",
    "AI Automation",
    "n8n Developer",
    "GoHighLevel Automation",
    "React Developer",
    "Next.js Developer",
    "Angular Developer",
    "Laravel Developer",
    "PHP Developer",
    "Node.js Developer",
    "Flutter Developer",
    "Shopify Developer",
    "Shopify Liquid Theme Development",
    "WordPress Developer",
    "WooCommerce Developer",
    "DevOps",
    "DevSecOps",
    "CRM and ERP Development",
    "SEO",
    "Meta Ads",
    "Google Ads",
  ],
  authors: [{ name: "Sarmad Saleem", url: SITE_URL }],
  creator: "Sarmad Saleem",
  publisher: "Sarmad Saleem",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Sarmad Saleem",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sarmadsaleem",
    creator: "@sarmadsaleem",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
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
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  category: "Portfolio",
  applicationName: "Sarmad Saleem Portfolio",
};

export const viewport: Viewport = {
  themeColor: "#0E1623",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sarmad Saleem",
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      url: SITE_URL,
      name: TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sarmad Saleem",
      url: SITE_URL,
      image: `${SITE_URL}/profile.png`,
      jobTitle: "Senior Full Stack Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK",
      },
      knowsAbout: [
        "SaaS Product Development",
        "AI Automation",
        "n8n",
        "GoHighLevel",
        "React",
        "Next.js",
        "Angular",
        "Node.js",
        "Laravel",
        "PHP",
        "Flutter",
        "Shopify",
        "DevOps",
        "DevSecOps",
        "AWS",
        "Search Engine Optimization",
        "Digital Marketing",
      ],
      sameAs: [
        "https://github.com/SarmadSalee",
        "https://www.linkedin.com/in/sarmad-saleem-dev",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-H742CC2C9K"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-H742CC2C9K');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <SmoothScroll>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
