import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://tissk-2.github.io",
  ),
  title: {
    default: `${profile.fullName} (${profile.handle}) · Full-Stack Developer`,
    template: `%s · ${profile.fullName}`,
  },
  description:
    "Portfolio of Arfan Akbar Dwinarta (Tissk), a Class XI software engineering student in Malang building full-stack web apps with Laravel, Next.js, PostgreSQL, and Flutter.",
  openGraph: {
    title: `${profile.fullName} (${profile.handle})`,
    description:
      "Full-stack Laravel, Next.js, PostgreSQL, and Flutter builds from Malang, Indonesia.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/alnu-live.png",
        width: 2880,
        height: 1800,
        alt: "ALNU Alam Nusantara live site from Arfan Akbar Dwinarta’s portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} (${profile.handle})`,
    description:
      "Full-stack Laravel, Next.js, PostgreSQL, and Flutter builds from Malang, Indonesia.",
    images: ["/images/alnu-live.png"],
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=JetBrains+Mono:wght@700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
