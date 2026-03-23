import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js RSC Playground",
  description: "Playground for SSR and RSC experiments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-gray-50 text-gray-900 font-sans antialiased">
        <div className="min-h-full flex flex-col">
          <header className="bg-white shadow-sm border-b">
            <div className="max-w-4xl mx-auto px-4 py-4">
              <h1 className="text-2xl font-bold text-gray-800">
                Next.js RSC Playground
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Server & Client Components Demo
              </p>
            </div>
          </header>
          <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
