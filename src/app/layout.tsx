import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { AuthProvider } from "@/components/auth-provider";
import { ExperienceProvider } from "@/components/experience-provider";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const display = Fraunces({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Yasin Farms | Grown with purpose", template: "%s | Yasin Farms" },
  description: "Explore farm-grown pineapples, responsibly raised animals, pure honey, and wholesale supply from Yasin Farms.",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${sans.variable} ${display.variable}`}><ExperienceProvider><AuthProvider><CartProvider>{children}</CartProvider></AuthProvider></ExperienceProvider></body></html>;
}
