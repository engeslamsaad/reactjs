export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 font-sans">
      <main className="flex flex-col items-center gap-8 p-8">
        <div className="text-6xl">🚀</div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white text-center">
          Deployment Test
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-md">
          If you can see this page, the deployment was successful!
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          <div className="bg-white dark:bg-gray-700 rounded-xl shadow p-6 text-center">
            <div className="text-2xl font-bold text-green-500">✓</div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Build</p>
          </div>
          <div className="bg-white dark:bg-gray-700 rounded-xl shadow p-6 text-center">
            <div className="text-2xl font-bold text-green-500">✓</div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Deploy</p>
          </div>
          <div className="bg-white dark:bg-gray-700 rounded-xl shadow p-6 text-center">
            <div className="text-2xl font-bold text-green-500">✓</div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Running</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-8">
          Next.js &bull; {new Date().toLocaleDateString()}
        </p>
      </main>
    </div>
  );
}
