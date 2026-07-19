"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="w-full bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-extrabold text-cyan-400"
        >
          🎬 VibeStream
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8">

          <Link
            href="/"
            className="hover:text-cyan-400 transition"
          >
            Home
          </Link>

          <Link
            href="/dashboard"
            className="hover:text-cyan-400 transition"
          >
            Dashboard
          </Link>

          <Link
            href="/subscription"
            className="hover:text-cyan-400 transition"
          >
            Subscription
          </Link>

          <Link
            href="/profile"
            className="hover:text-cyan-400 transition"
          >
            Profile
          </Link>

          {session ? (
            <button
              onClick={() => signOut()}
              className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="bg-cyan-500 px-4 py-2 rounded-lg hover:bg-cyan-600"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}