import { createContext, useState, useContext, memo } from "react";

const Context = createContext(null);

const FirstChildren = () => {
  console.log("First Children rendered");
  const value = useContext(Context);
  return <div className="text-center">First Children - {value} </div>;
};

const SecondChildren = memo(() => {
  console.log("Second Children rendered");
  return (
    <div className="text-center">
      Second Children - It does not actually consumer context value! but
      memoized
    </div>
  );
});

// Example: Demonstrating that a component will re-render when its parent re-renders, even if it doesn’t consume the context value.
const ThirdChildren = () => {
  console.log("Third Children rendered");
  return (
    <div className="text-center">
      Third Children - It does not actually consumer context value!
    </div>
  );
};

const ParentContext = () => {
  const [contextValue, setContextValue] = useState("Initial Context");

  return (
    <div className="border border-gray-500 w-125 mx-auto p-4">
      <Context.Provider value={contextValue}>
        <FirstChildren />
        <SecondChildren />
        <ThirdChildren />
      </Context.Provider>
      {/* <SecondChildren />   */} {/* Note: Non-context component can be   */}
      <button
        onClick={() => setContextValue("Updated Context")}
        className="border border-gray-500 p-3 text-gray-500"
      >
        Update Context
      </button>
    </div>
  );
};

export default ParentContext;
