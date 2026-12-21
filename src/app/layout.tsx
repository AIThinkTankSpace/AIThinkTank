import type { Metadata } from "next";
import "./globals.css";
import "./site.css";
import { fontVariables } from "@/lib/fonts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingPromoBar from "@/components/FloatingPromoBar";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { WebsiteJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    default: "AI Think Tank — AI, Explained Kindly. Free Help for Parents, Teachers and Everyone",
    template: "%s | AI Think Tank",
  },
  description:
    "Free, simple help with AI for parents, teachers, students and anyone who feels unsure about it. Safe AI games for kids. No sign-up needed.",
  keywords: [
    "AI for kids",
    "AI for teens",
    "AI for beginners",
    "learn AI",
    "artificial intelligence education",
    "AI tools for students",
    "AI for business",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.aithinktank.space",
    siteName: "AI Think Tank",
    title: "AI Think Tank — AI, Explained Kindly. Free Help for Parents, Teachers and Everyone",
    description:
      "Free, simple help with AI for parents, teachers, students and anyone who feels unsure about it. Safe AI games for kids. No sign-up needed.",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "AI Think Tank",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Think Tank — AI, Explained Kindly",
    description:
      "Simple help for anyone who feels unsure about AI. One small step at a time. No sign-up needed.",
    images: ["/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  alternates: {
    canonical: "https://www.aithinktank.space",
  },
  metadataBase: new URL("https://www.aithinktank.space"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${fontVariables} min-h-screen flex flex-col bg-white`}>
        <GoogleAnalytics />
        <WebsiteJsonLd />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingPromoBar />
      </body>
    </html>
  );
}
