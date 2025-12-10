import type { Metadata } from "next";
import { Playfair_Display, Raleway } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  display: "swap",
});

const raleway = Raleway({ 
  subsets: ["latin"], 
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ladykaka Photos | Photography Portfolio",
  description: "Capturing moments, emotions, and stories through the lens of a photographer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={cn(
        playfair.variable, 
        raleway.variable, 
        "font-sans antialiased min-h-screen flex flex-col bg-black text-white selection:bg-[#D4AF37] selection:text-black"
      )} suppressHydrationWarning>
        <CustomCursor />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
