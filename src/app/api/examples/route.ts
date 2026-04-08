export async function GET() {
  return Response.json({
    name: "next_practice",
    framework: "Next.js 16 App Router",
    examples: [
      "/examples",
      "/examples/blog",
      "/examples/search?sort=asc",
      "/examples/client",
      "/examples/images",
    ],
  });
}
