import InputFocusExample from "./InputFocusExample";
import CounterRef from "./CounterRef";
import TimerExample from "./TimerExample";
import PreviousValueExample from "./PreviousValueExample";
import CounterRef_02 from "./CounterRef_02";
import ClickTracker from "./ClickTracker";

const HookRef = () => {
  return (
    <>
      <div className="flex flex-wrap items-start gap-4">
        <InputFocusExample />
        <CounterRef />
        <CounterRef_02 />
        <PreviousValueExample />
        <div className="flex items-start mt-4">
          <TimerExample />
        </div>

        <ClickTracker buttonLabel={"Button A"} />
        <ClickTracker buttonLabel={"Button B"} />
      </div>
    </>
  );
};

export default HookRef;
