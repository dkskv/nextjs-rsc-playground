import Link from "next/link";
import Route1Client from "../../components/Route1Client";
import { getServerTime } from "../../lib/fakeData";

export default async function Route1Page() {
  const serverTime = await getServerTime();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Route 1: Server + Client Counter
        </h1>
        <div className="bg-blue-50 p-4 rounded-lg mb-6">
          <h2 className="text-lg font-semibold text-blue-800 mb-2">
            Server Component
          </h2>
          <p className="text-blue-700">
            Server time: <span className="font-mono">{serverTime}</span>
          </p>
        </div>
        <Route1Client initialServerText={`server-time: ${serverTime}`} />
      </div>

      <div className="flex gap-4">
        <Link
          href="/"
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          ← Home
        </Link>
        <Link
          href="/route2"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Route 2 →
        </Link>
      </div>
    </div>
  );
}
