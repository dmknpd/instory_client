import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { Poppins } from "next/font/google";
import "@/src/app/globals.css";
import QueryProvider from "@/src/providers/QueryProvider";

const poppins = Poppins({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Instory",
  description: "Share your life in stories with photos and videos.",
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
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
