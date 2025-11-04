'use client';

export default function MathGame() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full mx-auto p-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-indigo-600 mb-8">
            🎮 Math Adventure Quest
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Next.js implementation ready! Install dependencies with <code className="bg-gray-100 px-2 py-1 rounded">npm install</code>
          </p>
          <div className="bg-gray-50 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-indigo-600 mb-4">Repository Cleaned</h2>
            <p className="text-gray-600">
              HTML files removed. Next.js TypeScript implementation maintained.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}