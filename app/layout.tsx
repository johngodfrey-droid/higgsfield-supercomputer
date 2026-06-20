import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "CJS Studio Technologies — Creative Digital Experiences",
  description:
    "Lagos-based creative technology studio crafting immersive digital experiences, AI-powered media, 3D animation, and transformative brand identities.",
  keywords: ["CJS Studios", "creative technology", "Lagos", "3D animation", "AI media", "film production"],
  openGraph: {
    title: "CJS Studio Technologies",
    description: "We build digital experiences that move the world.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} ${inter.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
