import { useRef } from "react";

let sharedClicks = 0;

// Notice that ownClicks maintains an independent count for each component instance,
// whereas sharedClicks maintains a common count.
const ClickTracker = ({ buttonLabel }) => {
  const ownClicks = useRef(0);

  function handleClick() {
    sharedClicks += 1;
    ownClicks.current += 1;
    console.log(
      `${buttonLabel} | own clicks: ${ownClicks.current} | shared click ${sharedClicks}s:`,
    );
  }

  return (
    <>
      <div className="border w-125 p-3">
        <h1 className="text-xl font-semibold text-center">Click Tracker </h1>
        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={handleClick}
        >
          {buttonLabel}
        </button>
      </div>
    </>
  );
};

export default ClickTracker;
