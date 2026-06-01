import { Outlet, Link } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          InterviewAI
        </Link>
        <nav className="flex gap-4">
          <Link to="/login" className="text-sm text-gray-600 hover:text-gray-900">
            Login
          </Link>
          <Link
            to="/register"
            className="text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-md hover:bg-indigo-700"
          >
            Get Started
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t px-6 py-4 text-center text-sm text-gray-400">
        © 2024 InterviewAI. All rights reserved.
      </footer>
    </div>
  );
}