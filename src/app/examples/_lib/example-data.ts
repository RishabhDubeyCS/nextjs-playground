export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "next-16-routing",
    title: "Next 16 routing patterns",
    summary:
      "Nested layouts and file-based routing make route structure explicit and easy to inspect.",
    category: "Routing",
    readTime: "4 min read",
    body: [
      "The App Router uses folders to create segments and special files like page.tsx and layout.tsx to decide what renders.",
      "Dynamic segments like [slug] let you generate multiple pages from a shared component while still preserving nested layouts.",
      "Loading UI, error boundaries, and not-found handling are all colocated with the route they belong to.",
    ],
  },
  {
    slug: "server-and-client-components",
    title: "Server and client components",
    summary:
      "Server Components keep data fetching on the server, while client components add interactivity where needed.",
    category: "Rendering",
    readTime: "5 min read",
    body: [
      "Pages and layouts are Server Components by default, which means they can fetch data without shipping that logic to the browser.",
      "A file becomes a Client Component when it starts with use client. That boundary should stay as small as possible.",
      "Passing serialized data from server to client keeps the client bundle smaller and the page easier to reason about.",
    ],
  },
  {
    slug: "search-params-and-state",
    title: "Search params and URL state",
    summary:
      "Search params are useful for sorting, filtering, and making state shareable through the URL.",
    category: "Navigation",
    readTime: "3 min read",
    body: [
      "Server pages can read searchParams to render based on the incoming request.",
      "Client components can update the current URL using the history API and stay in sync with Next navigation hooks.",
      "This pattern works well for filters, tabs, and sortable lists where the URL should reflect UI state.",
    ],
  },
];

export function getBlogPosts() {
  return blogPosts;
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
