import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
} from "next/font/google";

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
  metadataBase: new URL(
    "https://studio.nebari.com.au",
  ),

  title: {
    default: "Nebari Studio",
    template: "%s | Nebari Studio",
  },

  applicationName: "Nebari Studio",

  description:
    "An independent studio for ideas, experiments and useful things. Home to projects including Nebari Gallery and Local Legend.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "https://studio.nebari.com.au",
    siteName: "Nebari Studio",
    title: "Nebari Studio",
    description:
      "An independent studio for ideas, experiments and useful things. Home to projects including Nebari Gallery and Local Legend.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nebari Studio",
    description:
      "An independent studio for ideas, experiments and useful things. Home to projects including Nebari Gallery and Local Legend.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}