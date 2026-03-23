import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to RSC Playground
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Experiment with Server and Client Components in Next.js App Router
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/route1"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Route 1 (Counter)
          </Link>
          <Link
            href="/route2"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Route 2 (Input + Server Prop)
          </Link>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Features</h2>
        <div className="grid md:grid-cols-2 gap-4 text-left">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">
              Server Components
            </h3>
            <p className="text-sm text-blue-700">
              RSC for data fetching and server-side rendering
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">
              Client Components
            </h3>
            <p className="text-sm text-green-700">
              Interactive UI with React hooks and state
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
