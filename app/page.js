export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1e1f24] via-[#2b2d33] to-[#1e1f24] overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-[-80px] left-[-80px] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl z-0" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-24 text-center text-white">
        <h1 className="text-5xl font-extrabold mb-6 leading-tight">
          Empower Learning<br />Through Live Collaboration
        </h1>
        <p className="text-lg text-gray-300 max-w-xl mb-10">
          EduConnect bridges the gap between teachers and students in real time. Host classes, share ideas, and connect like never before.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg"
          >
            Get Started
          </a>
          <a
            href="/login"
            className="border border-white hover:bg-white hover:text-black font-semibold px-6 py-3 rounded-lg transition"
          >
            I have an account
          </a>
        </div>
      </div>
    </div>
  );
}
