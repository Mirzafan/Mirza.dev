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
  title: "Muhammad Mirza Fanani | Full-Stack & ML Developer",
  description: "Personal portfolio of Muhammad Mirza Fanani, a Full-Stack Developer and Machine Learning / AI Developer based in Indonesia. Explore web engineering projects, skills, certifications, and AI/ML applications.",
  keywords: ["Muhammad Mirza Fanani", "Mirza Fanani", "Full Stack Developer", "Machine Learning Engineer", "AI Developer", "Web Developer Portfolio", "Next.js Developer"],
  authors: [{ name: "Muhammad Mirza Fanani" }],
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
