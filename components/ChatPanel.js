'use client'

import { useState } from 'react'

export default function ChatPanel() {
  const [messages, setMessages] = useState([
    { sender: 'Vikas', text: 'Hey there!' },
    { sender: 'You', text: 'Hi!' },
  ])
  const [input, setInput] = useState('')

  const sendMessage = (e) => {
    e.preventDefault()
    if (input.trim() === '') return
    setMessages([...messages, { sender: 'You', text: input }])
    setInput('')
  }

  return (
    <div className="flex flex-col h-full bg-[#2a2b30] p-4 rounded-lg">
      <div className="flex-1 overflow-y-auto mb-4 space-y-2 text-sm text-white">
        {messages.map((msg, i) => (
          <div key={i}>
            <span className="font-semibold">{msg.sender}:</span> {msg.text}
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-3 py-2 rounded-l bg-[#1e1f24] border border-gray-600 text-white"
          placeholder="Type a message..."
        />
        <button
          type="submit"
          className="px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-r"
        >
          Send
        </button>
      </form>
    </div>
  )
}
