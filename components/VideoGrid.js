export default function VideoGrid({ participants = [] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {participants.map((name, i) => (
        <div key={i} className="bg-[#313338] rounded-lg h-40 flex items-center justify-center text-white text-sm">
          {name}
        </div>
      ))}
    </div>
  )
}
