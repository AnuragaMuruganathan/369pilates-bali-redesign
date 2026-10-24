import type { Metadata, Viewport } from "next";
import { Mrs_Saint_Delafield, Saira } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import "./globals.css";

// Squared, Eurostile-style sans that echoes the logo lettering
const saira = Saira({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-saira", display: "swap" });
// Handwritten accent for the "Pilates for a better you" signature only
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-delafield", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.369pilatesbali.com"),
  title: {
    default: "369 Pilates Bali | Reformer Pilates Studio in Ungasan",
    template: "%s | 369 Pilates Bali",
  },
  description:
    "Reformer Pilates studio in Ungasan, Bali. Group classes, private and duet sessions that build strength, flexibility and mindfulness.",
  openGraph: {
    title: "369 Pilates Bali",
    description: "Your Pilates Haven in Bali. Reformer classes in Ungasan.",
    images: ["/images/studio-reception.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fffdf6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${saira.variable} ${script.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-lime focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
