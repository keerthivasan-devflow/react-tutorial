const ClickEvent = ({ count, ClickEventHandler }) => {
  return (
    <div className="border p-3 w-125 mx-auto text-center">
      <h1 className="font-semibold text-2xl">Click Event</h1>
      <p>Count - {count}</p>
      <button
        onClick={ClickEventHandler}
        className="border px-3 cursor-pointer"
      >
        Click Button
      </button>
    </div>
  );
};

export default ClickEvent;
