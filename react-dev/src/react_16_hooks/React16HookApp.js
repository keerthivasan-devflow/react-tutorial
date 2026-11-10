import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Navigation from "./Navigation";
import HookState from "./use_state/HookState";
import HookEffect from "./use_effect/HookEffect";
import HookContext from "./use_context/HookContext";
import HookReducer from "./use_reducer/HookReducer";
import HookMemo from "./use_memo/HookMemo";
import HookRef from "./use_ref/HookRef";
import HookCallback from "./use_callback/HookCallback";

const React16HookApp = () => {
  return (
    <div className="m-4">
      <BrowserRouter>
        <Routes>
          <Route path="/home" element={<Navigate to={"/"} />} />
          <Route path="/" element={<Navigation />}>
            <Route
              index
              element={
                <h1 className="text-4xl font-bold text-center m-4">
                  Hooks demonstration will happen here!
                </h1>
              }
            />
            <Route path="use-state" element={<HookState />} />
            <Route path="use-effect" element={<HookEffect />} />
            <Route path="use-context" element={<HookContext />} />
            <Route path="use-reducer" element={<HookReducer />} />
            <Route path="use-ref" element={<HookRef />} />
            <Route path="use-memo" element={<HookMemo />} />
            <Route path="use-callback" element={<HookCallback />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default React16HookApp;
