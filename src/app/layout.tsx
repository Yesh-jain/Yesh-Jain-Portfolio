import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";
import NoiseOverlay from "@/components/NoiseOverlay";
import Navbar from "@/components/Navbar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Yesh Jain | Full Stack Developer",
  description:
    "Personal portfolio of Yesh Jain, a Full Stack Developer (Java + MERN) based in Sagar, Madhya Pradesh. Specializing in high-performance web systems and clean architectures.",
  keywords: [
    "Yesh Jain",
    "Yesh Jain Developer",
    "Full Stack Developer Sagar",
    "Java Spring Boot Developer",
    "MERN Stack Developer India",
    "Next.js Portfolio",
    "Creative Developer Portfolio",
  ],
  openGraph: {
    title: "Yesh Jain | Full Stack Developer",
    description:
      "Explore the interactive design work and full-stack software portfolio of Yesh Jain, building modular web applications.",
    url: "https://yesh-jain.vercel.app",
    siteName: "Yesh Jain Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased bg-black text-white`}
      >
        <LenisProvider>
          <NoiseOverlay />
          <CustomCursor />
          <Navbar />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
