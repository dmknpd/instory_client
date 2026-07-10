import type { Metadata, Viewport } from "next";
import { Toaster } from "react-hot-toast";
import { Poppins } from "next/font/google";
import "@/src/app/globals.css";
import QueryProvider from "@/src/providers/QueryProvider";
import { SocketProvider } from "@/src/providers/SocketProvider";
import { SerwistProvider } from "@serwist/turbopack/react";
import {
  APP_DESCRIPTION,
  APP_METADATA_BASE,
  APP_NAME,
  APP_THEME_COLOR,
} from "@/src/lib/pwa-config";

const poppins = Poppins({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: APP_METADATA_BASE,
  applicationName: APP_NAME,
  title: APP_NAME,
  description: APP_DESCRIPTION,
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: APP_NAME,
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: APP_THEME_COLOR,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${poppins.variable} antialiased flex flex-col min-h-screen`}
      >
        <Toaster position="top-center" reverseOrder={false} />
        <QueryProvider>
          <SocketProvider>
            {process.env.NODE_ENV === "production" ? (
              <SerwistProvider swUrl="/serwist/sw.js">
                {children}
              </SerwistProvider>
            ) : (
              children
            )}
          </SocketProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
