## React Router

This is the modern way to set up routing in React web apps. It uses the browser’s History API (pushState, replaceState) to manage navigation and enables advanced data APIs like loaders, actions, and fetchers introduced in React Router v6.4+.

## createBrowserRouter()

- It creates a routing configuration. The configuration tells the BrowserRouter that what could happen on a specific path or route.

- Data Routers should not be held in React state. You should create your router once outside of the React tree and pass it to <RouterProvider>. This is the React component that connects your router instance to the React tree. Here, the React tree is internal-heirarchical structure which built from your components.

- It expects a stable router object — not one that changes every render.
- In other words, this builds a router instance that contains all your route definitions, loaders, actions, and navigation logic. This router is not a React component — it’s an object that manages navigation state internally.

## Required Parameter's Object Properties

1.  path
2.  element
3.  children
4.  errorElement
5.  Component
6.  caseSensitive
7.  index
8.  id
9.  loader
10. action
11. middleware
12. handle

## Optional Object Properties Of createBrowserRouter()

1.  basename - set a base URL for all routes when you're deploying your app in a subdirectory.
2.  hydrationData - Used in SSR setups. This provides preloaded data to hydrate the client router so it doesn’t refetch unnecessarily.
3.  future
4.  window

## Important Considerations Of createBrowserRouter()

1. History API → Provides clean URLs without hashes by using the browser’s native History API (`pushState`, `replaceState`).
2. Data APIs → Supports loaders, actions, and fetchers for declarative data fetching and mutations.
3. Nested Routes → Allows routes to be nested with `children`, enabling hierarchical layouts and shared UI.
4. Server-Side Rendering → Integrates with SSR setups, supporting hydration data for seamless client-side interactivity.
5. Basename Option → Lets you configure a base path when deploying apps in subdirectories.
6. Future Flags → Provides opt-in experimental features to prepare for React Router v7 migration.
7. Do not create the router inside components → It must be defined once outside the React tree.
8. SEO → createBrowserRouter is preferred over HashRouter for SEO-friendly URLs.

## Difference Between createBrowserRouter vs createHashRouter vs createMemoryRouter

1. createBrowserRouter - Standard web apps - Clean URLs, supports data APIs
2. createHashRouter - Static file servers - Uses # in URLs, no server config
3. createMemoryRouter - Testing / React Native - Stores history in memory

## Declarative Router vs Data Router

In React Router, a Declarative Router is the traditional component-based setup (<BrowserRouter>, <Routes>, <Route>) where routes are defined inside the React tree, while a Data Router (createBrowserRouter, RouterProvider) moves route configuration outside React rendering and adds powerful features like loaders, actions, and pending states. Declarative is simpler and ideal for small apps, while Data Routers are designed for complex apps needing integrated data fetching and mutations.

- Routes are declared (or) configured directly in JSX using <BrowserRouter>, <Routes>, and <Route>.

## Data Router Features

Declarative is simpler; Data Routers add boilerplate but more power.

1. Loaders → Fetch data before rendering.
2. Actions → Handle mutations (form submissions, updates).
3. Pending states → Show UI while data is loading.
4. useFetcher → Manage background data requests.
5. Use Case → Larger apps needing route-driven data management, SSR hydration, or complex navigation.

## See Example Component For Better Understanding - Data Router

Here, the router handles data fetching via usersLoader.

- The component doesn’t need useEffect or local state.
- Data is guaranteed to be available when <Users /> renders.
- Errors and pending states can also be handled at the route level.

## Key Difference

- Declarative Router → Component fetches data itself (external fetching).
- Data Router → Router fetches data via loaders, and components simply consume it.
