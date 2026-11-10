import { createContext, useContext } from "react";

let Counter = createContext({ firstcounter: 0, secondCounter: 0 });

function Parent() {
  let result = useContext(Counter);
  return (
    <>
      <Counter.Provider value={{ firstcounter: 10, secondCounter: 20 }}>
        <h1>Parent Component - {JSON.stringify(result)}</h1>
      </Counter.Provider>

      <Counter.Provider value={{ firstcounter: 10, secondCounter: 20 }}>
        <Children />
      </Counter.Provider>
    </>
  );
}

function Children() {
  let result = useContext(Counter);
  return (
    <>
      <h1>Children Component - {JSON.stringify(result)}</h1>
    </>
  );
}

export default Parent;
