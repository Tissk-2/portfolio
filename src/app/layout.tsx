import type { Metadata } from "next";
import { Fira_Sans, JetBrains_Mono, Onest } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-onest",
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-fira-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  title: {
    default: `${profile.fullName} · Full-Stack Developer`,
    template: `%s · ${profile.fullName}`,
  },
  description:
    "Portfolio of Arfan Akbar Dwinarta, a Class XI software engineering student at SMKN 4 Malang shipping Laravel backends, Next.js interfaces, PostgreSQL schemas, and Flutter apps.",
  openGraph: {
    siteName: `${profile.fullName} Portfolio`,
    url: "/",
    title: `${profile.fullName} · Full-Stack Developer`,
    description:
      "Full-stack Laravel, Next.js, PostgreSQL, and Flutter builds from Malang, Indonesia.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Shin Joy Spa bilingual booking platform built by Arfan Akbar Dwinarta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} · Full-Stack Developer`,
    description:
      "Full-stack Laravel, Next.js, PostgreSQL, and Flutter builds from Malang, Indonesia.",
    images: ["/images/og-cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${firaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="page-frame">
          <SiteHeader />
          <div className="shell-grid">
            <div className="shell-rail" aria-hidden="true" />
            <div className="shell-body">
              {children}
              <SiteFooter />
            </div>
            <div className="shell-rail shell-rail--right" aria-hidden="true" />
          </div>
        </div>
      </body>
    </html>
  );
}
