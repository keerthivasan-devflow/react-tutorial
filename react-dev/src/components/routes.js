import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import App from "./App";
import Body from "./Body";
import About from "./About";
import Container from "./Container";
import Contact from "./Contact";
import Error from "./Error";
import RestaurantMenu from "./RestaurantMenu";
import Login from "./Login";
import Cart from "./Cart";

const Grocery = lazy(() => import("../components/Grocery"));

export const appRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "/container",
        element: <Container />,
      },
      {
        path: "/restaurant/:restId",
        element: <RestaurantMenu />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
    ],
  },
  {
    path: "/home",
    element: <Navigate to={"/"} />,
  },
]);
