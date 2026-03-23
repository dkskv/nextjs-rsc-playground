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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
