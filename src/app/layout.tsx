import type { Metadata } from "next";
import Script from "next/script";
import { TerminalIntro } from "@/components/terminal-intro";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yash Makwana | Creative Technologist & Developer",
  description:
    "Yash Makwana builds digital experiences across software, web development, electronics, and practical technology projects.",
  openGraph: {
    title: "Yash Makwana | Creative Technologist & Developer",
    description: "Building practical digital experiences across software, web, and technology.",
    type: "website",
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
