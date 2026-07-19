export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-8 py-8 text-center text-gray-400">

        <h2 className="text-xl font-bold text-white">
          🎬 VibeStream
        </h2>

        <p className="mt-2">
          Stream. Watch. Share.
        </p>

        <div className="flex justify-center gap-8 mt-4">
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>

        <p className="mt-6 text-sm">
          © 2026 VibeStream. All rights reserved.
        </p>

      </div>
    </footer>
  );
}