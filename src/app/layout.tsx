import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://methodridge.co"),
  title: "Methodridge | Business Operations & Technology Support",
  description:
    "Practical business support, organized information, and smarter workflows for small businesses and independent professionals.",
  applicationName: "Methodridge",
  openGraph: {
    type: "website",
    url: "https://methodridge.co",
    siteName: "Methodridge",
    title: "Methodridge | Business Operations & Technology Support",
    description:
      "Helping small businesses work smarter with practical business support, organized information, and better workflows.",
  },
  twitter: {
    card: "summary",
    title: "Methodridge | Business Operations & Technology Support",
    description:
      "Helping small businesses work smarter with practical business support, organized information, and better workflows.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
