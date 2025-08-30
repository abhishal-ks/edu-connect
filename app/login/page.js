'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState('student');

  const handleLogin = (e) => {
    e.preventDefault();
    router.push(`/dashboard/${role}`);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-tr from-[#1e1f24] via-[#2a2b30] to-[#1e1f24] overflow-hidden flex items-center justify-center">
      {/* Abstract circles in background */}
      <div className="absolute w-[600px] h-[600px] bg-blue-800/20 rounded-full top-[-150px] left-[-150px] blur-3xl" />
      <div className="absolute w-[400px] h-[400px] bg-purple-700/20 rounded-full bottom-[-100px] right-[-100px] blur-2xl" />

      {/* Login form container */}
      <div className="z-10 bg-[#313338] text-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Welcome Back</h2>
        <p className="text-sm text-gray-400 text-center mb-6">Log in to your account</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <select
            className="w-full bg-[#1e1f24] border border-gray-600 text-white px-3 py-2 rounded focus:outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
          <input
            className="w-full bg-[#1e1f24] border border-gray-600 text-white px-3 py-2 rounded focus:outline-none"
            placeholder="Email"
            required
          />
          <input
            type="password"
            className="w-full bg-[#1e1f24] border border-gray-600 text-white px-3 py-2 rounded focus:outline-none"
            placeholder="Password"
            required
          />
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition">
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{' '}
          <a href="/register" className="text-blue-400 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
