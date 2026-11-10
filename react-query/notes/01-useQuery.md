## useQuery()

- useQuery returns an object with several properties.
- ["posts", id] - If you use composite key, React Query knows exactly which piece of data is stale. Also fine‑grained control over cache invalidation, letting you refresh just the affected post instead of invalidating the entire posts list.

1. Caching

- React Query stores the result of each query in a cache, keyed by queryKey.
- Example: The data returned is cached under the key ["posts"]

2. Deduplication

- If multiple components request the same query at the same time (same queryKey), React Query deduplicates the network requests.
- Instead of firing multiple identical HTTP calls, it runs the queryFn once and shares the result across all consumers.

3. Refetching

- When you invalidate a query (e.g., after a mutation), React Query looks up the cache by queryKey and knows which data to refetch.
- React Query sees that ["posts"] is stale and refetches it. `queryClient.invalidateQueries({ queryKey: ["posts"] })`

## Core Special Features of useQuery

- Unique queryKey → Every query is identified by a unique key, which enables caching, deduplication, and refetching logic.
- Automatic caching → Data fetched once is stored and reused across components, avoiding repeated network calls.
- Background refetching → When data becomes stale, it refetches in the background while still showing cached data.
- Built-in states → Provides isLoading, isError, isSuccess, and isFetching flags, simplifying UI logic without manual state handling.
- Error handling → Errors are automatically captured and exposed via the error property.
- Deduplication → Multiple components using the same query key share one request, preventing duplicate API calls.
