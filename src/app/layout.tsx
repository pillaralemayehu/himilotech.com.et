import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "HimiloX Technologies PLC", template: "%s | HimiloX Technologies PLC" },
  description: "Enterprise software, AI, mobile, web and ERP systems from Addis Ababa, Ethiopia.",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#0E0F0C", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
