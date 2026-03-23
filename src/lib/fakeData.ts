export async function getServerTime() {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return new Date().toISOString();
}

const quotes = [
  "RSC is for fast server rendering and partial rehydration.",
  "Next.js App Router makes nested layouts easy.",
  "React Compiler improves bundling and tree-shaking.",
  "SSR + RSC = powerful full-stack React experience.",
];

export async function getRandomQuote() {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}
