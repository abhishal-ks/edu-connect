'use client'

import { useRouter } from 'next/navigation'

const mockClasses = [
  { id: 1, title: 'Advanced Math', date: 'Sept 2, 2025' },
  { id: 2, title: 'Physics Lab Live', date: 'Sept 4, 2025' },
]

export default function TeacherDashboard() {
  const router = useRouter()

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1e1f24] via-[#2b2d33] to-[#1e1f24] text-white px-6 py-10">
      {/* Background blobs */}
      <div className="absolute w-[400px] h-[400px] bg-pink-600/10 blur-2xl rounded-full top-[-120px] right-[-120px]" />
      <div className="absolute w-[300px] h-[300px] bg-cyan-500/10 blur-2xl rounded-full bottom-[-100px] left-[-80px]" />

      <div className="relative z-10">
        <h1 className="text-3xl font-bold mb-6">Welcome, Teacher 👩‍🏫</h1>

        {/* Upcoming Classes */}
        <h2 className="text-xl font-semibold mb-4">Upcoming Classes</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {mockClasses.map(cls => (
            <div key={cls.id} className="bg-[#313338] p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold mb-1">{cls.title}</h3>
              <p className="text-sm text-gray-400 mb-3">{cls.date}</p>
              <button
                onClick={() => router.push(`/class/${cls.id}`)}
                className="bg-purple-600 hover:bg-purple-700 text-white text-sm px-4 py-2 rounded"
              >
                Start Class
              </button>
            </div>
          ))}
        </div>

        {/* Create New Class */}
        <h2 className="text-xl font-semibold mb-4">Create a New Class</h2>
        <form className="bg-[#313338] p-6 rounded-lg space-y-4 max-w-lg">
          <input
            type="text"
            placeholder="Class Title"
            className="w-full bg-[#1e1f24] text-white px-3 py-2 rounded border border-gray-600 focus:outline-none"
          />
          <input
            type="date"
            className="w-full bg-[#1e1f24] text-white px-3 py-2 rounded border border-gray-600 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded"
          >
            Create Class
          </button>
        </form>
      </div>
    </div>
  )
}
