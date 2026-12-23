import type { Metadata } from "next";
import Script from "next/script";
import { TerminalIntro } from "@/components/terminal-intro";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yash-portfolio-one-phi.vercel.app"),
  title: "Yash Makwana | Creative Technologist & Developer",
  description:
    "Yash Makwana builds digital experiences across software, web development, electronics, and practical technology projects.",
  alternates: {
    canonical: "https://yash-portfolio-one-phi.vercel.app/",
  },
  openGraph: {
    title: "Yash Makwana | Creative Technologist & Developer",
    description:
      "Building digital experiences across web development, 3D experiences, and web applications.",
    type: "website",
    siteName: "Yash Makwana",
    url: "https://yash-portfolio-one-phi.vercel.app/",
    images: [
      {
        url: "https://yash-portfolio-one-phi.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Yash Makwana — Creative Technologist & Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Makwana | Creative Technologist & Developer",
    description:
      "Building digital experiences across web development, 3D experiences, and web applications.",
    images: [
      {
        url: "https://yash-portfolio-one-phi.vercel.app/og-image.png",
        alt: "Yash Makwana — Creative Technologist & Developer",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <TerminalIntro />
        {children}
        <Script id="terminal-intro-session" strategy="beforeInteractive">
          {`try {
  if (sessionStorage.getItem("yash-portfolio-terminal-intro") === "complete") {
    document.documentElement.dataset.terminalIntroSeen = "true";
  }
} catch (error) {
  console.warn("Could not check the terminal intro session.", error);
}`}
        </Script>
      </body>
    </html>
  );
}
