import type { Metadata, Viewport } from "next";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import Shell from "@/components/shell";
import Pwa from "@/components/pwa";
export const metadata: Metadata = {
  title: { default: "SatSet — Ride & Send", template: "%s | SatSet" },
  description: "Simulasi portofolio transportasi dan pengiriman instan SatSet.",
  manifest: "/manifest.json",
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
  appleWebApp: { capable: true, title: "SatSet", statusBarStyle: "default" }
};
export const viewport: Viewport = { themeColor: "#075b43", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><Pwa/><Shell>{children}</Shell></body></html>;
}

