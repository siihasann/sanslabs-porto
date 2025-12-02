import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "John Developer - Frontend Developer Portfolio",
  description: "Passionate Frontend Developer crafting beautiful, interactive web experiences with React, Next.js, and modern technologies. Specializing in responsive design, animations, and user experience.",
  keywords: ["Frontend Developer", "React Developer", "Next.js", "TypeScript", "Web Development", "UI/UX", "Portfolio", "JavaScript", "CSS", "HTML"],
  authors: [{ name: "John Developer" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "John Developer - Frontend Developer Portfolio",
    description: "Crafting beautiful, interactive web experiences with modern technologies",
    url: "https://johndeveloper.dev",
    siteName: "John Developer Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "John Developer - Frontend Developer Portfolio",
    description: "Crafting beautiful, interactive web experiences with modern technologies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
