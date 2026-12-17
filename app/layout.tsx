import type { Metadata, Viewport } from "next";
import "./globals.css";
import { config } from "./lib/config";

export const metadata: Metadata = {
  title: `For ${config.nickname} 💖`,
  description: "A little surprise, made just for you.",
};
export const viewport: Viewport = { themeColor: "#1a0b2e", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Nunito:wght@400;600;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
