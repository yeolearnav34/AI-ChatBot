import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      {/* Logo */}
      <div className="mb-6 w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center text-2xl font-bold text-white">
        G
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-white mb-3">GroqCloud</h1>
      <p className="text-gray-400 text-lg mb-8 max-w-md">
        The fastest AI inference on earth. Chat with open-source models instantly.
      </p>

      {/* Stats */}
      <div className="flex gap-8 mb-10 text-center">
        <div>
          <div className="text-2xl font-bold text-orange-400">2000+</div>
          <div className="text-sm text-gray-500">tokens/sec</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-orange-400">30+</div>
          <div className="text-sm text-gray-500">models</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-orange-400">Free</div>
          <div className="text-sm text-gray-500">to start</div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <Link
          href="/chat"
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Try it free →
        </Link>
        <Link
          href="/chat"
          className="border border-gray-700 hover:border-gray-500 text-gray-300 px-6 py-3 rounded-lg transition"
        >
          API Docs
        </Link>
      </div>

      {/* Footer note */}
      <p className="mt-16 text-gray-600 text-sm">
        Powered by the LPU™ Inference Engine · Built with Next.js
      </p>
    </main>
  );
}
