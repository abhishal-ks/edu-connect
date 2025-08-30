'use client'

import { useRouter } from 'next/navigation'

export default function ClassCard({ title, date, id }) {
  const router = useRouter()

  return (
    <div className="bg-[#313338] p-4 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-400 mb-3">{date}</p>
      <button
        onClick={() => router.push(`/class/${id}`)}
        className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
      >
        Join Class
      </button>
    </div>
  )
}
