import Beginner from "./beginners/Beginner";
import React16HookApp from "./react_16_hooks/React16HookApp";
import React18HookApp from "./react_18_hooks/React18HookApp";
import { RouterProvider } from "react-router";
import { appRoutes } from "./components/routes.js";

import RenderApp from "./general/render-props/RenderApp.js";

const App = () => {
  return (
    <div>
      {/* <Beginner /> */}
      {/* <React16HookApp /> */}
      {/* <React18HookApp /> */}
      {/* <RouterProvider router={appRoutes} /> */}
      {/* <RenderApp /> */}
    </div>
  );
};

export default App;
