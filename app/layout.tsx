import type { Metadata, Viewport } from "next";
import {
  Bangers,
  Bebas_Neue,
  Comic_Neue,
  Dela_Gothic_One,
  Fraunces,
  Geist,
  Geist_Mono,
  Libre_Baskerville,
  Orbitron,
  Pixelify_Sans,
  Press_Start_2P,
  Rye,
  Space_Grotesk,
  Special_Elite,
} from "next/font/google";
import { Analytics } from "@/components/analytics";
import { OpenOnHash } from "@/components/open-on-hash";
import { SideRails } from "@/components/side-rails";
import { ChatPanel } from "@/components/chat-panel";
import { SiteFooter } from "@/components/site-footer";
import { portraitScript } from "@/components/portrait";
import { lookScript } from "@/components/look";
import { LookEffects } from "@/components/look-effects";
import { SiteHeader } from "@/components/site-header";
import { education } from "@/data/experience";
import { contact, site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Fonts used only by the alternative looks (data/looks.ts). Not preloaded: a browser
// downloads them only once a look that uses them is switched on.
const rye = Rye({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--font-rye" });
const specialElite = Special_Elite({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--font-special-elite" });
const libreBaskerville = Libre_Baskerville({ weight: ["400", "700"], subsets: ["latin"], preload: false, display: "swap", variable: "--font-libre-baskerville" });
const orbitron = Orbitron({ weight: ["500", "700"], subsets: ["latin"], preload: false, display: "swap", variable: "--font-orbitron" });
const spaceGrotesk = Space_Grotesk({ weight: ["400", "600", "700"], subsets: ["latin"], preload: false, display: "swap", variable: "--font-space-grotesk" });
const bangers = Bangers({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--font-bangers" });
const comicNeue = Comic_Neue({ weight: ["400", "700"], subsets: ["latin"], preload: false, display: "swap", variable: "--font-comic-neue" });
const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--font-bebas-neue" });
const delaGothic = Dela_Gothic_One({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--font-dela-gothic" });
const pixelify = Pixelify_Sans({ weight: ["500", "700"], subsets: ["latin"], preload: false, display: "swap", variable: "--font-pixelify" });
const pressStart = Press_Start_2P({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--font-press-start" });
const fraunces = Fraunces({ weight: ["500", "700"], subsets: ["latin"], preload: false, display: "swap", variable: "--font-fraunces" });
const lookFonts = [rye, specialElite, libreBaskerville, orbitron, spaceGrotesk, bangers, comicNeue, bebasNeue, delaGothic, pixelify, pressStart, fraunces].map((f) => f.variable).join(" ");

const defaultTitle = `${site.name} | ${site.role}, AI & Product Engineering`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    locale: "en_US",
    images: [{ url: "/og/default.png", width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/default.png"],
    title: defaultTitle,
    description: site.description,
  },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090d",
  colorScheme: "dark",
};

const personId = `${site.url}/#person`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      url: site.url,
      jobTitle: site.role,
      description: site.description,
      image: `${site.url}${site.photo}`,
      email: `mailto:${contact.email}`,
      homeLocation: {
        "@type": "Place",
        address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      },
      knowsAbout: site.knowsAbout,
      alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
      sameAs: [contact.linkedin, contact.github],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      author: { "@id": personId },
      publisher: { "@id": personId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${lookFonts} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: portraitScript }} />
        <script dangerouslySetInnerHTML={{ __html: lookScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <LookEffects />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <SideRails />
        <ChatPanel />
        <OpenOnHash />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
