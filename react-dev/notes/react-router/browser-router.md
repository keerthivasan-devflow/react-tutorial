## Declarative Routers | <BrowserRouter> vs <Routes> vs <Route>

If you’re using <BrowserRouter />, you almost always pair it with <Routes> and <Route> to define navigation. This acts as a container for all your route definitions. It looks at the current URL and decides which <Route> inside it should match. Only the first matching <Route> is rendered (this is different from older versions where multiple could match). It replaces the older <Switch> component from React Router v5.

## Nested Routes

1. The parent route is /hooks.
2. All child routes (use-state, use-effect, etc.) are relative to /hooks.
   - /hooks/use-state → <HookState />
   - /hooks/use-effect → <HookEffect />
3. For nested routes to work correctly, the path in <Route> and the to in <Link> should match, and they should be written as relative paths (without a leading slash).

```jsx
// Here, <App /> is always rendered, and inside it React Router swaps out the child route (Home, About, Contact) depending on the URL.
<Routes>
  <Route path="/home" element={<App />}>
    <Route index element={<Home />} /> {/* Default Routes*/}
    <Route path="about" element={<About />} />
    <Route path="contact" element={<Contact />} />
  </Route>
</Routes>
```

## Default Routes

1. This route has no path.
2. It renders the respective component when the parent route is matched exactly.

## Uncaught Error: useRoutes() may be used only in the context of a <Router> component

React Router’s routing hooks (useRoutes, useNavigate, useLocation, etc.) can only work if there’s a router provider wrapping your component tree
