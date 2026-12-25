
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { siteUrl } from "../data/site";
import "./globals.css";

const baseUrl = (siteUrl()?.trim() || "https://dhruvvansh.vercel.app").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: "Dhruv Vansh | B.Tech CSE (AI-ML) & Web Developer",
  description:
    "Dhruv Vansh — B.Tech CSE (AI-ML) student at Adani University and web developer (ex-intern at Webgat Solutions). Projects: RideGo, Student Mate, Grid Cast.",
  applicationName: "Dhruv Vansh Portfolio",
  authors: [{ name: "Dhruv Vansh", url: baseUrl }],
  creator: "Dhruv Vansh",
  metadataBase: new URL(baseUrl),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Dhruv Vansh | B.Tech CSE (AI-ML) & Web Developer",
    description:
      "Frontend and web development projects, skills, internship, and education of Dhruv Vansh at Adani University.",
    type: "website",
    siteName: "Dhruv Vansh Portfolio",
    locale: "en_IN",
    url: baseUrl,
    images: [{ url: "/dhruv-alternate.jpg", alt: "Dhruv Vansh" }],
  },
  twitter: {
    card: "summary",
    title: "Dhruv Vansh | B.Tech CSE (AI-ML) & Web Developer",
    description:
      "B.Tech CSE (AI-ML) student at Adani University and web developer. Explore RideGo, Student Mate, Grid Cast, and skills.",
    images: ["/dhruv-alternate.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dhruv Vansh",
  url: baseUrl,
  image: `${baseUrl}/dhruv-alternate.jpg`,
  jobTitle: "B.Tech CSE (AI-ML) Student & Web Developer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Adani University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/in/dhruv-vansh-97931038b/",
    "https://github.com/dhruvvansh8768-netizen",
  ],
  knowsAbout: [
    "Frontend Development",
    "Web Development",
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "PostgreSQL",
    "Supabase",
    "Python",
    "C",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {children}

        <Analytics />
      </body>
    </html>
  );
}
