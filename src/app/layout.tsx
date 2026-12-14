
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

const description =
  "Software engineer and cybersecurity graduate based in Riyadh, Saudi Arabia. Explore my work in full-stack development, mobile applications, artificial intelligence, and cybersecurity.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000"
  ),

  title: "Yara Alrasheed — Software Engineer",

  description,

  applicationName: "Yara Alrasheed Portfolio",

  keywords: [
    "Yara Alrasheed",
    "Software Engineer",
    "Full Stack Developer",
    "Mobile Application Developer",
    "Cybersecurity",
    "Artificial Intelligence",
    "Flutter",
    "Python",
    "Swift",
    "Riyadh",
    "Saudi Arabia",
    "Developer Portfolio",
  ],

  authors: [{ name: "Yara Alrasheed" }],

  creator: "Yara Alrasheed",

  publisher: "Yara Alrasheed",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Yara Alrasheed",
    title: "Yara Alrasheed — Software Engineer",
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Yara Alrasheed — Software Engineering Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Yara Alrasheed — Software Engineer",
    description,
    images: ["/og-image.png"],
  },

  category: "technology",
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
