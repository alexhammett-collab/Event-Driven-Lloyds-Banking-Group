import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lloyds Banking Group × Devin | Autonomous Incident Resolution",
  description: "See how Devin by Cognition transforms L3 incident management for Lloyds Banking Group — from ServiceNow trigger to autonomous root-cause analysis, Splunk signal correlation, and MS Teams reporting.",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: "#006A4D",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "LBG × Devin",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
