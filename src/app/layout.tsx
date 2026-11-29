import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya Sulekar | Full-Stack Developer",
  description:
    "Full-Stack Developer building modern, scalable, responsive web applications with Next.js, React, Node.js, Tailwind CSS, PostgreSQL, and Drizzle ORM.",
  keywords: [
    "Aditya Sulekar",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "PostgreSQL",
    "Drizzle ORM",
    "Kolhapur",
    "Portfolio",
  ],
  authors: [{ name: "Aditya Sulekar" }],
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    title: "Aditya Sulekar | Full-Stack Developer",
    description:
      "Full-Stack Developer building modern, scalable web applications using Next.js, React, Node.js, Tailwind CSS, and PostgreSQL.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#fafafa] text-gray-900 selection:bg-[#a31515] selection:text-white">
        {children}
      </body>
    </html>
  );
}
