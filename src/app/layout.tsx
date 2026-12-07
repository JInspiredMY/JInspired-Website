import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "J. Inspired | Curating Transformational Travel Experiences in Malaysia",
    template: "%s | J. Inspired"
  },
  description: "J. Inspired curates transformational travel experiences across Malaysia — health & wellness, education & experiential learning, property & lifestyle, nature & adventure, and culture & heritage.",
  keywords: ["Malaysia travel", "wellness travel Malaysia", "health screening travel Malaysia", "education tour Malaysia", "nature and adventure Malaysia", "culture and heritage Malaysia"],
  authors: [{ name: "J. Inspired" }],
  creator: "J. Inspired",
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "https://journeyinspired.travel",
    siteName: "J. Inspired",
    title: "J. Inspired | Curating Transformational Travel Experiences in Malaysia",
    description: "Curating transformational travel experiences across Malaysia — health & wellness, education, property & lifestyle, nature & adventure, and culture & heritage.",
  },
  twitter: {
    card: "summary_large_image",
    title: "J. Inspired | Transformational Travel Malaysia",
    description: "Curating transformational travel experiences across Malaysia.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}