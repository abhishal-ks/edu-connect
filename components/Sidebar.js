'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar({ role = 'student' }) {
  const pathname = usePathname()

  const menu = {
    student: [
      { label: 'Dashboard', path: '/dashboard/student' },
      { label: 'My Classes', path: '/dashboard/student/classes' },
    ],
    teacher: [
      { label: 'Dashboard', path: '/dashboard/teacher' },
      { label: 'My Classes', path: '/dashboard/teacher/classes' },
      { label: 'Create Class', path: '/dashboard/teacher/create' },
    ],
  }

  return (
    <aside className="w-64 min-h-screen bg-[#2a2b30] text-white p-6 space-y-4">
      <h2 className="text-lg font-bold mb-4">EduConnect</h2>
      {menu[role].map((item, idx) => (
        <Link
          key={idx}
          href={item.path}
          className={`block px-3 py-2 rounded hover:bg-[#3a3b40] ${pathname === item.path ? 'bg-[#3a3b40]' : ''}`}
        >
          {item.label}
        </Link>
      ))}
    </aside>
  )
}
