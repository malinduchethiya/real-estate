import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FavoritesProvider } from "@/lib/favorites";
import AppFrame from "@/components/AppFrame";

export const metadata: Metadata = {
  title: "Hearth — Find a home you'll love",
  description:
    "A photography-led, mobile-first real estate discovery experience. Search smarter, save favorites, and tour with confidence.",
};

export const viewport: Viewport = {
  themeColor: "#006AFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <FavoritesProvider>
          <AppFrame>{children}</AppFrame>
        </FavoritesProvider>
      </body>
    </html>
  );
}
