'use client'

import ClassCard from '@/components/ClassCard'

export default function StudentDashboard() {
  const upcoming = [
    { id: 1, title: 'Math 101', date: 'Sept 2, 2025' },
    { id: 2, title: 'History Deep Dive', date: 'Sept 4, 2025' },
  ]

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1e1f24] via-[#2b2d33] to-[#1e1f24] text-white px-6 py-10">
      {/* Background Blur Blobs */}
      <div className="absolute w-[400px] h-[400px] bg-purple-600/10 blur-2xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[300px] h-[300px] bg-blue-500/10 blur-2xl rounded-full bottom-[-80px] right-[-80px]" />

      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-3xl font-bold mb-6">Welcome back, Student 👋</h1>

        <h2 className="text-xl font-semibold mb-4">Your Upcoming Classes</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {upcoming.map(cls => (
            <ClassCard key={cls.id} {...cls} />
          ))}
        </div>
      </div>
    </div>
  )
}
