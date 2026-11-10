import { useState } from "react";

const Greetings = () => {
  const [greeting, setGreeting] = useState("Welcome to the Magic Show!");

  const updateGreeting = () => {
    setGreeting("Thank for coming to the show!");
  };

  return (
    <div className="border border-gray-500 p-4 w-125 text-center m-3">
      <h1 className="font-semibold text-xl m-2">
        useState w/ String Datatype Implementation
      </h1>
      <h2 className="text-2xl text-orange-500">{greeting}</h2>
      <button
        className="border border-gray-500 text-gray-500 p-2 cursor-pointer"
        onClick={updateGreeting}
      >
        Expose your gratitude
      </button>
    </div>
  );
};

export default Greetings;
