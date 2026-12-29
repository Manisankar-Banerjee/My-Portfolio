import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Manisankar Banerjee | Cybersecurity & Cloud Engineering",
    template: "%s | Manisankar Banerjee",
  },
  description:
    "Cybersecurity and cloud engineering portfolio of Manisankar Banerjee, MCA candidate and IT Engineer focused on infrastructure, networking, and security.",
  openGraph: {
    title: "Manisankar Banerjee | Cybersecurity & Cloud Engineering",
    description:
      "Cybersecurity, cloud infrastructure, network engineering, technical projects, and MB Tech Solutions.",
    type: "website",
    siteName: "Manisankar Banerjee",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Manisankar Banerjee | Cybersecurity & Cloud Engineering",
    description:
      "Cybersecurity, cloud infrastructure, network engineering, and technical projects.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
