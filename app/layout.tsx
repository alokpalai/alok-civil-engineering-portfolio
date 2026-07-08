import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { profile } from "@/lib/data";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl = "https://alok-civileng.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Civil Engineering Portfolio`,
    template: `%s — ${profile.name}`,
  },
  description:
    "Civil Engineering undergraduate at Delhi Technological University specializing in structural engineering, underground infrastructure, computational engineering and sustainable construction. CERN Technical Studentship applicant.",
  keywords: [
    "Civil Engineering",
    "Structural Engineering",
    "Tunnel Engineering",
    "CERN Technical Studentship",
    "Delhi Technological University",
    "BIM",
    "Infrastructure Engineering",
    "Computational Engineering",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.name} — Civil Engineering Portfolio`,
    description:
      "Structural engineering, underground infrastructure and computational civil engineering portfolio — CERN Technical Studentship applicant.",
    siteName: `${profile.name} — Civil Engineering Portfolio`,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${profile.name} — Civil Engineering Portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Civil Engineering Portfolio`,
    description: "Structural engineering, underground infrastructure and computational civil engineering portfolio.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Civil Engineering Undergraduate",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: profile.institution,
    },
    url: siteUrl,
    email: profile.email,
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: [
      "Structural Engineering",
      "Tunnel Engineering",
      "Geotechnical Engineering",
      "Construction Management",
      "Building Information Modelling",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${plexSans.variable} ${plexMono.variable} font-body`}>
        <ThemeProvider>
          <ScrollProgress />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
