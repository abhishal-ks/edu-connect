'use client'

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center border-b border-gray-800 bg-[#1e1f24] text-white">
      <Link href="/" className="text-xl font-bold text-blue-500">
        EduConnect
      </Link>
      <div className="space-x-4 text-sm">
        <Link href="/login" className="hover:text-blue-400">Login</Link>
        <Link href="/register" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 text-white">
          Get Started
        </Link>
      </div>
    </nav>
  )
}
