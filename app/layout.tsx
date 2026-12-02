import type { Metadata } from "next";
import { Outfit, Source_Serif_4 } from "next/font/google";
import { DemoBanner, SiteFooter, SiteHeader } from "@/components/shell";
import "./globals.css";
import { SiteAnalytics } from "./vercel-analytics";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

const live = process.env.NEXT_PUBLIC_LIVE_BOOKING === "true";

export const metadata: Metadata = {
  title: {
    default: "Meridian · Umrah flights",
    template: "%s · Meridian",
  },
  description:
    "Compare Umrah flights into Jeddah and Medina for travel agents in the UK, the United States and Canada. This deployment is a demonstration until airline and payment accounts are connected.",
  robots: live ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${outfit.variable} ${sourceSerif.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <DemoBanner />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <SiteAnalytics />
      </body>
    </html>
  );
}
