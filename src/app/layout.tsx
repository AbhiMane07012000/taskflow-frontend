import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Inter,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TaskFlow Pro",
    template: "%s | TaskFlow Pro",
  },
  description:
    "Manage projects, organize tasks, and collaborate with your team using TaskFlow Pro.",
  applicationName: "TaskFlow Pro",
  authors: [{ name: "Abhijeet Mane" }],
  creator: "Abhijeet Mane",
  keywords: [
    "TaskFlow Pro",
    "TaskFlow",
    "taskflowpro",
    "taskflow pro",
    "Project Management Software",
    "Task Management System",
    "Task Management Application",
    "Project Tracking Software",
    "Team Collaboration Platform",
    "SaaS Project Management",
    "Task Tracking Tool",
    "Team Productivity Tool",
    "Project Planning Software",
    "Task Assignment",
  ],  
  verification: {
    google: "Iiqhz8xRV6A80AdIX4A2JSBcqNpfGYDi0DOT9oGri4g"
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang= "en"
  className = {`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${plusJakartaSans.variable} h-full antialiased`
}
    >
  <body className="min-h-full flex flex-col" >
    <Providers>{ children } </Providers>
    </body>
    </html>
  );
}