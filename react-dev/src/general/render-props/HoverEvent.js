const HoverEvent = ({ count, HoverEventHandler }) => {
  return (
    <div className="border p-3 w-125 mx-auto text-center">
      <h1 className="font-semibold text-2xl">Hover Event</h1>
      <p>Count - {count}</p>
      <button
        className="border px-3 cursor-pointer"
        onMouseOver={HoverEventHandler}
      >
        Hover Button
      </button>
    </div>
  );
};

export default HoverEvent;
