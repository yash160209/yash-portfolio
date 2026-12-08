import type { Metadata } from "next";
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
