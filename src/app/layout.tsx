import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import DashboardShell from "@/components/layout/DashboardShell";

// 1. Configure the font
const inter = Inter({ subsets: ["latin"] });

// 2. Configure SEO Metadata
export const metadata: Metadata = {
  title: "Modern Dashboard",
  description: "A high-performance sales dashboard built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* 3. Wrap the children in the DashboardShell 
          This ensures the Sidebar and Topbar persist across all pages.
        */}
        <DashboardShell>
          {children}
        </DashboardShell>
      </body>
    </html>
  );
}