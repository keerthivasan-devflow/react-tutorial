## Declarative Navigation Using <Link /> Component

This enables client-side navigation without triggering a full page reload, making SPAs faster and smoother. It is the primary way to navigate between routes declaratively in React Router.

- Works seamlessly with <BrowserRouter>, <Routes>, and <Route> components.
- You specify the destination route via props instead of imperative navigation.

## Imperative Navigation Using useNavigate() Hook

- useNavigate() - Useful when navigation depends on conditions (e.g., after form submission, authentication, or API response)

## if <Link> already knows where to go via its to prop, why do we also need to define routes with createBrowserRouter?

1. This only updates the URL in the browser when clicked.
2. But on its own, it doesn’t tell React Router what UI should render at `/about`.
3. createrBrowserRouter helps what should happen when you arrive at a route. `/about`

## Two types of routing in React

1. Client-Side Routing - No network requests are made. Instead, the component is rendered directly, with network calls only being triggered when fetching API data.

2. Server-Side Routing - When using an anchor tag like "/about.html", a network request is made to fetch the about.html page, retrieve the data, and render the UI.
