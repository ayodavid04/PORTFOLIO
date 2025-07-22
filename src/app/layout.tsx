// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "David Oduola | Software & Automation Developer",
  description: "Portfolio showcasing backend, automation, and SaaS development",
  metadataBase: new URL("https://yourdomain.com"),
  openGraph: {
    title: "David Oduola | Software Engineer",
    description: "Check out my portfolio and past work.",
    url: "https://yourdomain.com",
    siteName: "David Oduola",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-black dark:bg-black dark:text-white antialiased">
        <Navbar />
        <div className="pt-20">{children}</div>
      </body>
    </html>
  );
}
