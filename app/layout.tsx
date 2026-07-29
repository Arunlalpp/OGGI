import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Poppins } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/Cursor/CustomCursor";
import Preloader from "@/components/Preloader/Preloader";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OGGI | Modern Men's Fashion",
  description:
    "OGGI – Where craftsmanship meets contemporary men's fashion. Discover our latest collections crafted for the modern man.",
  keywords: ["OGGI", "men's fashion", "luxury clothing", "contemporary menswear"],
  openGraph: {
    title: "OGGI | Modern Men's Fashion",
    description: "Crafted for the modern man. Premium menswear collections.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bigShoulders.variable} ${poppins.variable}`}>
      <body className="bg-oggi-black text-oggi-white antialiased overflow-x-clip">
        <Preloader />
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
