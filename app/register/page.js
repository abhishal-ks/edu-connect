'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState('student');

  const handleRegister = (e) => {
    e.preventDefault();
    router.push(`/dashboard/${role}`);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-tr from-[#1e1f24] via-[#2a2b30] to-[#1e1f24] overflow-hidden flex items-center justify-center">
      {/* Background blobs */}
      <div className="absolute w-[500px] h-[500px] bg-emerald-600/20 rounded-full top-[-100px] right-[-120px] blur-3xl" />
      <div className="absolute w-[400px] h-[400px] bg-indigo-500/20 rounded-full bottom-[-100px] left-[-100px] blur-2xl" />

      {/* Form container */}
      <div className="z-10 bg-[#313338] text-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Create Account</h2>
        <p className="text-sm text-gray-400 text-center mb-6">Sign up and start learning or teaching today</p>

        <form onSubmit={handleRegister} className="space-y-4">
          <select
            className="w-full bg-[#1e1f24] border border-gray-600 text-white px-3 py-2 rounded focus:outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
          <input
            className="w-full bg-[#1e1f24] border border-gray-600 text-white px-3 py-2 rounded"
            placeholder="Full Name"
            required
          />
          <input
            className="w-full bg-[#1e1f24] border border-gray-600 text-white px-3 py-2 rounded"
            placeholder="Email"
            required
          />
          <input
            type="password"
            className="w-full bg-[#1e1f24] border border-gray-600 text-white px-3 py-2 rounded"
            placeholder="Password"
            required
          />
          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded transition">
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <a href="/login" className="text-emerald-400 hover:underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}
