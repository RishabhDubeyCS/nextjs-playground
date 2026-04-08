# Next.js Examples Project

This project is a learning app for **Next.js 16 App Router**. It is built to teach the main concepts with small working examples inside one project.

## Run The Project

Start the dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

Useful commands:

```bash
npm run lint
npm run build
```

If PowerShell blocks `npm`, use:

```bash
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
```

## How To Learn This Project

Follow this order:

1. Open `/`
2. Open `/examples`
3. Open `/examples/guide`
4. Open `/examples/blog`
5. Open `/examples/blog/next-16-routing`
6. Open `/examples/search?sort=asc`
7. Open `/examples/client`
8. Open `/examples/images`
9. Open `/api/examples`
10. Try a missing route like `/examples/blog/not-real-post`

For every route, open the matching source file and compare the code with what you see in the browser.

## Project Structure

```text
src/
  app/
    layout.tsx
    page.tsx
    not-found.tsx
    globals.css
    examples/
      layout.tsx
      page.tsx
      guide/page.tsx
      _lib/example-data.ts
      blog/
        layout.tsx
        page.tsx
        [slug]/
          page.tsx
          loading.tsx
      search/page.tsx
      client/page.tsx
      images/page.tsx
    api/
      examples/route.ts
  components/
    examples/
      counter-card.tsx
      sort-controls.tsx
    ui/
      button.tsx
```

## What Each Part Teaches

### Root Files

- `src/app/layout.tsx`
  Root layout for the whole app.
- `src/app/page.tsx`
  Homepage that links all examples together.
- `src/app/not-found.tsx`
  Custom 404 page.
- `src/app/globals.css`
  Global styles.

### Shared Examples Section

- `src/app/examples/layout.tsx`
  Shared nested layout for `/examples/*`.
- `src/app/examples/page.tsx`
  Examples index page.
- `src/app/examples/guide/page.tsx`
  In-app study guide.
- `src/app/examples/_lib/example-data.ts`
  Shared example data stored in a private folder.

### Blog Example

- `src/app/examples/blog/layout.tsx`
  Nested layout inside the examples section.
- `src/app/examples/blog/page.tsx`
  Blog list page.
- `src/app/examples/blog/[slug]/page.tsx`
  Dynamic route using `[slug]`, `params`, `generateStaticParams()`, and `notFound()`.
- `src/app/examples/blog/[slug]/loading.tsx`
  Route loading UI.

### Search Params Example

- `src/app/examples/search/page.tsx`
  Reads `searchParams` on the server.
- `src/components/examples/sort-controls.tsx`
  Updates URL state on the client with `useSearchParams()` and `window.history.pushState()`.

### Client Component Example

- `src/app/examples/client/page.tsx`
  Server page that imports a client component.
- `src/components/examples/counter-card.tsx`
  Client component with `use client` and `useState`.

### Images Example

- `src/app/examples/images/page.tsx`
  Uses `next/image` with a local image from `public/`.

### API Example

- `src/app/api/examples/route.ts`
  Route handler that returns JSON.

## Main Next.js Concepts Used

- App Router
- Layouts
- Pages
- Dynamic routes
- Loading UI
- `notFound()`
- Server Components
- Client Components
- Search params
- Route handlers
- Image optimization

## Best Practice To Study

1. Run the app.
2. Open one route.
3. Open the related file.
4. Change some text or styles.
5. Refresh and observe what changed.
6. Add one extra example yourself.

## Good Next Features To Add

- `error.tsx`
- metadata example
- forms example
- server actions example
- fetch example from a real API

## Note

This project was written against the bundled local docs in `node_modules/next/dist/docs/` because this Next.js version may differ from older tutorials.
