import ClickEvent from "./ClickEvent";
import HoverEvent from "./HoverEvent";
import RenderProp from "./RenderProp";

const RenderApp = () => {
  return (
    <>
      <div className="mb-3">
        <RenderProp
          render={(state, setState) => (
            <ClickEvent count={state} ClickEventHandler={setState} />
          )}
        />
      </div>
      <div className="mt-3">
        <RenderProp
          render={(state, setState) => (
            <HoverEvent count={state} HoverEventHandler={setState} />
          )}
        />
      </div>
    </>
  );
};

export default RenderApp;
