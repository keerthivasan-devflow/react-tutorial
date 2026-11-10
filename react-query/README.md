## References

- YouTube Channel - Tutor Joe's Stanley

## To Configure React Tanstack Query

1. Create Project → `npm create vite@latest` start by generating a new react project folder
2. Install dependencies → `npm install` to set up the base project.
3. Add packages → `npm i @tanstack/react-query axios react-router-dom json-server` install the required libraries.
4. Configure JSON server → In package.json add a script to run the mock server.
   - `"server-json": "json-server --watch data.json --port 8083"`
5. Run servers → start your react app in one terminal `npm run dev` and launch the JSON server in another `npm run server-json`. Both should run simultaneously for local development.
6. Dev Tool Extension For React Tanstack Query - `npm i @tanstack/react-query-devtools`
7. Install scroll event package for react app - `npm i react-intersection-observer`

Note: Install the required version json-server - 0.17.4 Otherwise limit or page parameter will not work as expected.
http://localhost:8083/technologies?\_limit=10&\_page=2

## Regular Fetch Using useEffect

When you pass an empty dependency array to useEffect, it means the effect will run only once — specifically after the component mounts during the initial render. It won’t run again on updates or re-renders unless you explicitly include dependencies.

## TanStack Query

- First, wrap your application in a QueryClientProvider inside main.jsx.
- Create a QueryClient instance from TanStack Query and pass it to the provider.
- Inside your component, use the useQuery hook. This hook accepts an object with two main keys:
  - queryKey → identifies the request and the type of data being fetched.
  - queryFn → the function that performs the actual HTTP request.
- The useQuery hook automatically gives you data, isLoading, isError, and error states. You don’t need to manually manage these with useState.
- Unlike a regular fetch, which retrieves data every time, TanStack Query caches the result after the first fetch and reuses it for future calls, improving performance and efficiency.
- It does indeed cache query results, but it also performs background refetches to keep data fresh. When cached data is available, it is returned immediately to the component. At the same time, React Query may initiate a new request to the backend to check for updated data.
