// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/sidebar"; // ดึง Sidebar เข้ามาใช้

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Back-office",
  description: "ระบบจัดการหลังร้าน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex h-screen bg-gray-50 overflow-hidden`}>
        
        {/* เรียกใช้ Component Sidebar ตรงนี้แทนโค้ดเดิม */}
        <Sidebar />

        <main className="flex-1 overflow-y-auto bg-gray-100">
          {children}
        </main>
        
      </body>
    </html>
  );
}