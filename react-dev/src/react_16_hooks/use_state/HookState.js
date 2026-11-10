import { useState } from "react";
import Counter from "./Counter";
import FormHandling from "./FormHandling";
import Todo from "./Todo";
import Greetings from "./Greetings";
import OldValueLogger from "./OldValueLogger";

const HookState = () => {
  const [showCounter, setShowCounter] = useState(true);

  return (
    <>
      <h1 className="text-3xl font-extrabold text-center m-3">
        useState() Hook Implementation
      </h1>
      <section className="text-center m-3">
        <button
          type="button"
          className="border border-gray-500 text-gray-500 p-3"
          onClick={() => setShowCounter(!showCounter)}
        >
          {showCounter ? "Hide Counter Box" : "Show Counter Box"}
        </button>
      </section>

      <div className="flex flex-wrap items-start-start gap-4">
        {showCounter && <Counter />}
        <Greetings />
        <FormHandling />
        <Todo />
        <OldValueLogger />
      </div>
    </>
  );
};

export default HookState;
