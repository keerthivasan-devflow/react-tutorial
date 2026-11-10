## React Query Data Polling

React Query, data polling means automatically refetching query results on a fixed time interval using the refetchInterval option. Cached data is shown immediately, but the query keeps hitting the backend at regular intervals to stay updated.

- Polling is the process of repeatedly refetching data from the server at a set interval.
- Controlled by the `refetchInterval: 5000` property in useQuery.

## Background polling

- By default, polling pauses when the browser tab loses focus.
- Use `refetchIntervalInBackground: true` to keep polling even when the tab is inactive.

## Offline support

- React Query listens to browser online or offline events.
- Use `networkMode: 'always'` if you want polling regardless of connectivity.

## Unnecessary Fetch Call

- By default, React Query will automatically refetch queries when you switch back to a browser tab, even if you haven’t set refetchInterval or refetchIntervalInBackground. To prevent this behavior, you can disable the query by setting `enabled: false`.

## Important Notes

1. Polling is independent of staleTime → even fresh data can be polled.
2. Deduplication → if multiple components poll the same query key, only one network request is sent per interval.
3. Performance trade-off → frequent polling can overload the server; balance interval length with freshness needs.
