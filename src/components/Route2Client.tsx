"use client";

import { useState } from "react";
import Link from "next/link";

type Route2ClientProps = {
  initialServerText: string;
  serverComponent?: React.ReactNode;
};

export default function Route2Client({
  initialServerText,
  serverComponent,
}: Route2ClientProps) {
  const [text, setText] = useState("");

  return (
    <div className="bg-green-50 p-4 rounded-lg space-y-4">
      <h2 className="text-lg font-semibold text-green-800">Client Component</h2>

      <div>
        <p className="text-green-700 mb-2">
          Initial server message:{" "}
          <span className="font-mono">{initialServerText}</span>
        </p>
      </div>

      <div>
        <label className="block text-green-700 mb-2 font-medium">
          Type some text:
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-green-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            placeholder="Enter text here..."
          />
        </label>
        <p className="text-green-600 text-sm mt-1">
          You typed:{" "}
          <span className="font-mono italic">{text || "(nothing)"}</span>
        </p>
      </div>

      {serverComponent && (
        <div className="border-t pt-4">
          <h3 className="text-md font-semibold text-green-800 mb-2">
            Server Component passed as prop:
          </h3>
          {serverComponent}
        </div>
      )}

      <Link
        href="/route1"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
      >
        ← Go to Route 1
      </Link>
    </div>
  );
}
