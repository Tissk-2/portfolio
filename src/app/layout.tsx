import type { Metadata } from "next";
import { Motion } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";
import { archivo, jetbrainsMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: `${site.name} Portfolio`,
    url: "/",
    title: `${site.name} | ${site.role}`,
    description:
      "Full-stack Laravel, Next.js, Vue 3, PostgreSQL, and Flutter builds from Malang, Indonesia.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Arfan Akbar Dwinarta portfolio featuring shipped full-stack software built in Malang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.role}`,
    description:
      "Full-stack Laravel, Next.js, Vue 3, PostgreSQL, and Flutter builds from Malang, Indonesia.",
    images: ["/og.png"],
  },
};

// Runs before first paint so hidden-until-revealed styles never trap no-JS or reduced-motion visitors,
// and skips the shutter loader on inner routes, mobile/touch screens, and repeat visits in the session.
const flagsScript = `var r=document.documentElement;var t='dark';try{if(localStorage.getItem('ad_theme')==='light')t='light';}catch(e){}r.dataset.theme=t;r.style.colorScheme=t;r.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)r.classList.add('motion');var s=false;try{s=sessionStorage.getItem('ad_loaded')==='1'}catch(e){}if(location.pathname!=='/'||matchMedia('(hover: none), (pointer: coarse), (max-width: 767px)').matches||s)r.classList.add('no-loader');`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: flagsScript }} />
        <style
          dangerouslySetInnerHTML={{
            __html: "html.no-loader #loader{display:none!important}",
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        {/* Persistent WebGL host, transition curtain, cursor follower, and first-load shutter */}
        <div id="gl" aria-hidden="true" />
        <div id="curtain" aria-hidden="true">
          <div className="curtain__panel">
            <span className="curtain__label" data-curtain-label />
          </div>
        </div>
        <div id="cursor" aria-hidden="true">
          <span data-cursor-label />
        </div>
        <div id="loader" role="status" aria-label="Loading" className="no-print">
          <div className="loader__shutter loader__shutter--top" aria-hidden="true" />
          <div className="loader__shutter loader__shutter--bottom" aria-hidden="true" />
          <div className="loader__hud">
            <div className="loader__row">
              <span className="loader__name" data-loader-out>
                {site.firstName} {site.lastName}
              </span>
              <span className="loader__count tabular" data-loader-out data-loader-count>
                000%
              </span>
            </div>
            <div className="loader__track" data-loader-out>
              <div className="loader__bar" data-loader-bar />
            </div>
            <div className="loader__row loader__row--sub">
              <span data-loader-out>Malang, Indonesia</span>
              <span className="tabular" data-loader-out>
                {site.coordinates}
              </span>
            </div>
          </div>
        </div>

        <SiteHeader />
        <div className="site-shell">
          {children}
          <SiteFooter />
        </div>

        <Motion />
      </body>
    </html>
  );
}
