```js
{
  data: undefined; // The resolved data (or undefined if not yet fetched).
  dataUpdatedAt: 0;
  error: null; // Error object if the query failed.
  errorUpdateCount: 0;
  errorUpdatedAt: 0;
  failureCount: 0;
  failureReason: null;
  fetchStatus: "fetching";
  isEnabled: true;
  isError: false; // True if the query failed.
  isFetched: false;
  isFetchedAfterMount: false;
  isFetching: true; // True whenever a fetch is happening (including background refetches).
  isInitialLoading: true;
  isLoading: true; // True while the query is fetching for the first time.
  isLoadingError: false;
  isPaused: false;
  isPending: true;
  isPlaceholderData: false;
  isRefetchError: false;
  isRefetching: false;
  isStale: true;
  isSuccess: false; // True if the query succeeded.
  refetch: ƒ(); // Function to manually refetch the query.
  status: "pending" | "error" | "success";
}
```

## useQuery Configuration Object Keys

## 1. Core Keys

- **queryKey** → Unique identifier for the query (array or string).
- **queryFn** → Function returning a Promise that fetches the data.

## 2. Behavior Control

- **enabled** → Boolean to enable/disable automatic execution.
- **retry** → Number of retries on failure (default: 3).
- **retryDelay** → Delay function or number between retries.
- **refetchOnWindowFocus** → Refetch when window regains focus (default: true).
- **refetchOnReconnect** → Refetch when network reconnects (default: true).
- **refetchOnMount** → Refetch when component mounts (default: true).
- **refetchInterval** → Polling interval in ms (default: false).
- **refetchIntervalInBackground** → Continue polling when window is not focused.

## 3. Cache & Staleness

- **staleTime** → How long data is considered fresh before refetching.
- **cacheTime** → How long unused data stays in cache before garbage collection.
- **gcTime** → Alias for cacheTime in v5.

## 4. Data Transformation

- **select** → Function to transform the data before returning.
- **initialData** → Provide default data before the first fetch.
- **placeholderData** → Temporary data shown while fetching.
- **structuralSharing** → Controls how React Query compares old vs new data.

## 5. Lifecycle Callbacks

- **onSuccess** → Callback when query succeeds.
- **onError** → Callback when query fails.
- **onSettled** → Callback when query finishes (success or error).

## 6. Advanced

- **networkMode** → Controls how query behaves offline/online.
- **meta** → Attach custom metadata to the query.
- **throwOnError** → Throw errors instead of returning them.
- **suspense** → Enable React Suspense integration.
- **useErrorBoundary** → Send errors to React Error Boundaries.

## Most Frequently Configured Keys

- staleTime: 5000
- refetchInterval: 1000
- refetchIntervalInBackground: true // By default it will be "false"
- enabled: false,

## Infinite Scroll Button Optimization

```jsx
// Example: InfiniteScroll.jsx
<button
  type="button"
  className="btn"
  onClick={() => fetchNextPage()}
  disabled={!hasNextPage || isFetchingNextPage}
>
  {isFetchingNextPage
    ? "Loading..."
    : hasNextPage
      ? "Load More"
      : "No More Data"}
</button>
```
