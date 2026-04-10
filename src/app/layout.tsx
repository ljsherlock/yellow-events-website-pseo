import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { LargeLogo } from "@/components/LargeLogo";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Yellow Events",
    default: "Events Directory | Yellow Events",
  },
  description:
    "Discover the best tech conferences and industry events. Compare events, check speakers, attendee counts, and find the right events for your team.",
  metadataBase: new URL("https://helloyellow.ai"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <Header />
        <main className="flex-1 pt-20 md:pt-24">{children}</main>
        <LargeLogo />
        <Footer />
      </body>
    </html>
  );
}
