import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marwen-portfolio.vercel.app"),
  title: "Marwen Valeroso — AI & Software Engineer",
  description:
    "Marwen Valeroso is an AI & Software Engineer building API-driven applications, backend systems and web & mobile products.",
  openGraph: {
    title: "Marwen Valeroso — AI & Software Engineer",
    description:
      "API-driven applications, backend systems and web & mobile products — built with AI-assisted engineering.",
    images: ["/me/marwen-formal.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-bg text-fg">{children}</body>
    </html>
  );
}
