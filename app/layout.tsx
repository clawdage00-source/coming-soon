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
  title: "Clawdage",
  description:
    "Clawdage is a cloud kitchen management software with AI-powered inventory management and complete operations tools for food businesses in India.",
  keywords: [
    "Clawdage",
    "cloud kitchen software",
    "cloud kitchen management",
    "inventory management software",
    "AI inventory management",
    "restaurant inventory software",
    "kitchen inventory management",
    "food business software India",
    "best inventory management software India",
  ],
  icons: {
    icon: [
      { url: "/logo/tab.png?v=2", type: "image/png", sizes: "512x512" },
      { url: "/logo/tab.png?v=2", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/logo/tab.png?v=2",
    apple: [{ url: "/logo/tab.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Clawdage",
    description:
      "AI-powered cloud kitchen and inventory management software for modern food businesses in India.",
    siteName: "Clawdage",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Clawdage",
    description:
      "Cloud kitchen and AI inventory management software for food businesses in India.",
    images: ["/logo/tab.png"],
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
