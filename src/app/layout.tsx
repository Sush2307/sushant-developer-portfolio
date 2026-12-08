import type { Metadata } from "next";
import { Barlow_Condensed, Caveat, Montserrat, Roboto } from "next/font/google";
import { getPublicPortfolioSnapshot } from "@/lib/portfolio-data";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-accent",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings } = await getPublicPortfolioSnapshot();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: siteSettings.seo_title,
      template: "%s | Sushant Nirate",
    },
    description: siteSettings.seo_description,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: siteUrl,
      title: siteSettings.seo_title,
      description: siteSettings.seo_description,
      siteName: "Sushant Nirate Portfolio",
      images: siteSettings.og_image_url
        ? [{ url: siteSettings.og_image_url, alt: siteSettings.seo_title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: siteSettings.seo_title,
      description: siteSettings.seo_description,
      images: siteSettings.og_image_url ? [siteSettings.og_image_url] : undefined,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${caveat.variable} ${roboto.variable} ${montserrat.variable}`}
    >
      <body className="bg-brand-tan text-brand-black antialiased">
        {children}
      </body>
    </html>
  );
}
