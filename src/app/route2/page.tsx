import Link from "next/link";
import Route2Client from "../../components/Route2Client";
import ServerQuote from "../../components/ServerQuote";
import { getRandomQuote } from "../../lib/fakeData";

export default async function Route2Page() {
  const quote = await getRandomQuote();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Route 2: Server + Client + Server Prop
        </h1>
        <div className="bg-green-50 p-4 rounded-lg mb-6">
          <h2 className="text-lg font-semibold text-green-800 mb-2">
            Server Component
          </h2>
          <p className="text-green-700">
            Server quote: <span className="font-mono italic">"{quote}"</span>
          </p>
        </div>
        <Route2Client
          initialServerText={`quote: ${quote}`}
          serverComponent={<ServerQuote />}
        />
      </div>

      <div className="flex gap-4">
        <Link
          href="/"
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          ← Home
        </Link>
        <Link
          href="/route1"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          ← Route 1
        </Link>
      </div>
    </div>
  );
}
