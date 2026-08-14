// src/components/Sidebar.tsx
'use client'; // คีย์เวิร์ดสำคัญ! บอกว่าโค้ดนี้ทำงานฝั่งเบราว์เซอร์ เพื่อให้ใช้ Hook ได้

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname(); // ดึง URL ปัจจุบันมาตรวจสอบ

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-blue-700">My Admin</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2 mt-4">
        <Link 
          href="/" 
          className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
            pathname === '/' ? 'text-blue-700 bg-blue-50' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          Dashboard
        </Link>
        <Link 
          href="/orders" 
          // ใช้ startsWith เพื่อให้สีฟ้าค้างอยู่แม้จะเข้าไปในหน้าย่อย เช่น /orders/detail
          className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
            pathname.startsWith('/orders') ? 'text-blue-700 bg-blue-50' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          จัดการออเดอร์
        </Link>
        <Link 
          href="/customers" 
          className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
            pathname.startsWith('/customers') ? 'text-blue-700 bg-blue-50' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          ฐานข้อมูลลูกค้า
        </Link>
      </nav>
    </aside>
  );
}