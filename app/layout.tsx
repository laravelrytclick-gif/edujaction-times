import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/navbar";

import { ModalProvider } from "./context/ModalContext";
import EnquiryModal from "./components/EnquiryModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Education Times Abroad | Your Global Study Partner",
  description: "Discover top universities worldwide, explore study abroad opportunities, and get expert guidance for your international education journey.",
  keywords: "study abroad, universities, education, international students, college admissions, visa guidance",
  authors: [{ name: "Education Times Abroad" }],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "Education Times Abroad | Your Global Study Partner",
    description: "Discover top universities worldwide, explore study abroad opportunities, and get expert guidance for your international education journey.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Education Times Abroad | Your Global Study Partner",
    description: "Discover top universities worldwide, explore study abroad opportunities, and get expert guidance for your international education journey.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <meta name="theme-color" content="#000080" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Education Times Abroad" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased safe-area-inset`}
      >
        <ModalProvider>
              <Navbar />
        {children}
        <EnquiryModal />
        
        </ModalProvider>
      </body>
    </html>
  );
}