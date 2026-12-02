import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: "700" });
const inter = Inter({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const jetBrainsMono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  title: "FARDIN.DEV — Multidisciplinary Engineer",
  description: "Fardin — project manager, web app developer, AI engineer, researcher and software engineer.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://fardin-dev.vercel.app"),
  openGraph: {
    title: "FARDIN.DEV — Multidisciplinary Engineer",
    description: "Project leadership, web engineering, applied AI, research and software systems by Fardin.",
    type: "website",
    siteName: "FARDIN.DEV",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FARDIN.DEV — Multidisciplinary Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "FARDIN.DEV — Multidisciplinary Engineer", description: "Project leadership, web engineering, applied AI, research and software systems by Fardin.", images: ["/opengraph-image"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={spaceGrotesk.variable + " " + inter.variable + " " + jetBrainsMono.variable}>
      <body>{children}</body>
    </html>
  );
}


