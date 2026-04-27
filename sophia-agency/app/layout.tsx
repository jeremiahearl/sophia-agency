import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sophia-agency.example"),
  title: {
    default:
      "Sophia for Agencies — The white-label AI concierge for every site you ship",
    template: "%s · Sophia for Agencies",
  },
  description:
    "Sophia is the white-label AI chatbot built for agencies. Drop her into any client site in 90 seconds. Charge what you want. Keep the relationship.",
  openGraph: {
    title: "Sophia for Agencies",
    description:
      "The white-label AI concierge for every site you ship. One integration. Recurring revenue. Zero AI infrastructure.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-obsidian text-ink-primary antialiased">
        {children}
      </body>
    </html>
  );
}
