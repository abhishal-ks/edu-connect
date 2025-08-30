'use client'

const teacherClasses = [
  { id: 1, title: 'Algebra I', date: 'Sept 10, 2025' },
  { id: 2, title: 'Chemistry Basics', date: 'Sept 13, 2025' },
]

export default function TeacherClassesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Classes</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {teacherClasses.map(cls => (
          <div key={cls.id} className="bg-[#313338] p-4 rounded-lg shadow text-white">
            <h2 className="text-lg font-semibold">{cls.title}</h2>
            <p className="text-gray-400 text-sm">{cls.date}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
