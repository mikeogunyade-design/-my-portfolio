import Link from "next/link";
import { publicAssetExists } from "@/lib/assets";
import { Entrances } from "@/components/entrances";
import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Header, Socials } from "@/components/ui";
import { personal, validLinkedin } from "@/data/personal";
import "./globals.css";
const heading = Space_Grotesk({ subsets: ["latin"], variable: "--heading" });
const body = Inter({ subsets: ["latin"], variable: "--body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });
const url = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  metadataBase: url ? new URL(url) : undefined,
  title: {
    default: "Micheal Taiwo-Ogunyade | Software Engineer & Product Builder",
    template: "%s | Micheal Taiwo-Ogunyade",
  },
  description:
    "Software Engineering student at Chrisland University, exploring software for healthcare, chapel attendance and Nigerian commerce.",
  alternates: url ? { canonical: "/" } : undefined,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}`,
          }}
        />
        <link rel="icon" href="/favicon.svg" />
      </head>
      <body className={`${heading.variable} ${body.variable} ${mono.variable}`}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header cvAvailable={publicAssetExists(personal.publicCvPath)} />
        <Entrances />
        <main id="main">{children}</main>
        <footer>
          <Link className="brand" href="/#home">
            M↗O
          </Link>
          <p>
            {personal.name}
            <br />
            <small>Designed and built with intention.</small>
          </p>
          <nav>
            {[
              "Home",
              "About",
              "Skills",
              "Projects",
              "Education",
              "Contact",
            ].map((s) => (
              <a key={s} href={`/#${s.toLowerCase()}`}>
                {s}
              </a>
            ))}
          </nav>
          <Socials />
          <small>© {new Date().getFullYear()} MTO</small>
          <a href="#main">Back to top ↑</a>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: personal.name,
              description: personal.careerStage + " at Chrisland University",
              sameAs: [
                personal.github,
                ...(validLinkedin(personal.linkedinUrl)
                  ? [personal.linkedinUrl]
                  : []),
              ],
            }).replace(/</g, "\u003c"),
          }}
        />
      </body>
    </html>
  );
}
