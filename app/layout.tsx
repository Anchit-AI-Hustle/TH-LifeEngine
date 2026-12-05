import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./responsive.css";
import { AppVersionProvider } from "@/components/providers/AppVersionProvider";

export const metadata: Metadata = {
  title: "TH+ LifeEngine",
  description: "Personal wellness plans for yoga, movement, diet and sleep, tracked day by day.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#F7F7F8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="auto-scale">
        <AppVersionProvider>{children}</AppVersionProvider>
      </body>
    </html>
  );
}
