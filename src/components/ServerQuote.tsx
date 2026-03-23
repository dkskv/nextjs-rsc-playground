import { getRandomQuote } from "../lib/fakeData";

export default async function ServerQuote() {
  const quote = await getRandomQuote();
  return (
    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
      <h3 className="text-lg font-semibold text-purple-800 mb-2">
        Server Quote Component
      </h3>
      <p className="text-purple-700 italic font-medium">"{quote}"</p>
      <small className="text-purple-600 text-xs mt-2 block">
        (This is rendered on server)
      </small>
    </div>
  );
}
