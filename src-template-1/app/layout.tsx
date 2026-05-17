import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Full Stack Developer Portfolio | SaaS & Scalable Web Applications",
  description:
    "I design and develop high-performance web applications using modern technologies like React, Node.js, and cloud platforms. Real-world SaaS products & scalable solutions.",
  keywords: ["Full Stack Developer", "React", "Node.js", "SaaS", "Portfolio"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrains.variable} font-sans bg-[#050508] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
