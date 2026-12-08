
import type { Metadata, Viewport } from "next";
import "./globals.css";
import ServiceWorkerRegistration from "./components/pwa/ServiceWorkerRegistration";

export const metadata: Metadata = {
  title: "Plane Games",
  description: "A little fun, wherever you are.",
  applicationName: "Plane Games",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icons/plane-games.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body>
        {children}
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
