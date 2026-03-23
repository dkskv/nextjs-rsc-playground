"use client";

import { useState } from "react";
import Link from "next/link";

type Route1ClientProps = {
  initialServerText: string;
};

export default function Route1Client({ initialServerText }: Route1ClientProps) {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-blue-50 p-4 rounded-lg">
      <h2 className="text-lg font-semibold text-blue-800 mb-4">
        Client Component
      </h2>
      <p className="text-blue-700 mb-4">
        Initial server message:{" "}
        <span className="font-mono">{initialServerText}</span>
      </p>

      <div className="flex items-center gap-4 mb-4">
        <span className="text-blue-700">Client count:</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCount((prev) => prev - 1)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded font-medium transition-colors"
          >
            -
          </button>
          <span className="text-xl font-bold text-blue-800 min-w-[3rem] text-center">
            {count}
          </span>
          <button
            onClick={() => setCount((prev) => prev + 1)}
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded font-medium transition-colors"
          >
            +
          </button>
        </div>
      </div>

      <Link
        href="/route2"
        className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
      >
        Go to Route 2 →
      </Link>
    </div>
  );
}
