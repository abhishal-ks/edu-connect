'use client'

import { useParams } from 'next/navigation'
import ChatPanel from '@/components/ChatPanel'
import VideoGrid from '@/components/VideoGrid'

export default function ClassRoomPage() {
  const { id } = useParams()

  // Example participant list (can be dynamic)
  const participants = ['You', 'Vikas', 'Albert']

  return (
    <div className="min-h-screen bg-[#1e1f24] text-white flex flex-col md:flex-row">
      {/* Video Section */}
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Live Class #{id}</h1>
        <VideoGrid participants={participants} />
      </div>

      {/* Chat Section */}
      <div className="w-full md:w-80 p-4 border-t md:border-t-0 md:border-l border-gray-700 bg-[#2a2b30]">
        <h2 className="text-lg font-semibold mb-2">Class Chat</h2>
        <ChatPanel />
      </div>
    </div>
  )
}
