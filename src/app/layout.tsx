import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import GlobalCheckoutWrapper from "@/components/GlobalCheckoutWrapper";

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  ),
  title: "Glow Like Nothing | GLN — Premium Authentic Skincare & K-Beauty",
  description: "Discover 100% authentic K-Beauty and global skincare products. Imported directly from authorized brand distributors. Cash on Delivery across Bangladesh.",
  keywords: ["skincare", "k-beauty", "authentic cosmetics", "Bangladesh", "Dhaka", "gln", "Glow Like Nothing", "sunscreen", "cleanser", "serum"],
  openGraph: {
    title: "Glow Like Nothing | GLN — Premium Authentic Skincare",
    description: "Discover 100% authentic K-Beauty and global skincare products. Sourced from authorized distributors.",
    type: "website",
    locale: "en_BD",
    siteName: "Glow Like Nothing",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
          <CartDrawer />
          <GlobalCheckoutWrapper />
        </CartProvider>
      </body>
    </html>
  );
}
