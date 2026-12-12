import type { Metadata } from "next";
import { Fira_Sans, JetBrains_Mono, Onest } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-onest",
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-fira-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://tissk-2.github.io",
  ),
  title: {
    default: `${profile.fullName} · Full-Stack Developer`,
    template: `%s · ${profile.fullName}`,
  },
  description:
    "Portfolio of Arfan Akbar Dwinarta, a Class XI software engineering student at SMKN 4 Malang shipping Laravel backends, Next.js interfaces, PostgreSQL schemas, and Flutter apps.",
  openGraph: {
    title: `${profile.fullName} · Full-Stack Developer`,
    description:
      "Full-stack Laravel, Next.js, PostgreSQL, and Flutter builds from Malang, Indonesia.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/shin-joy-storefront.png",
        width: 1440,
        height: 900,
        alt: "Shin Joy Spa bilingual booking platform built by Arfan Akbar Dwinarta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} · Full-Stack Developer`,
    description:
      "Full-stack Laravel, Next.js, PostgreSQL, and Flutter builds from Malang, Indonesia.",
    images: ["/images/shin-joy-storefront.png"],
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
