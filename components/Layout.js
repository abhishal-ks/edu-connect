'use client'

import Sidebar from './Sidebar'

export default function DashboardLayout({ children, role }) {
  return (
    <div className="flex">
      <Sidebar role={role} />
      <main className="flex-1 p-6 bg-[#1e1f24] min-h-screen text-white">
        {children}
      </main>
    </div>
  )
}
