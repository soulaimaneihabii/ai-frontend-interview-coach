import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <Link to="/" className="text-2xl font-bold text-indigo-600 mb-8">
        InterviewAI
      </Link>

      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border p-8">
        <Outlet />
      </div>

      <p className="mt-6 text-xs text-gray-400">
        © 2024 InterviewAI
      </p>
    </div>
  );
}