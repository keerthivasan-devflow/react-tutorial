import SimpleReducer from "./SimpleReducer";
import ComplexReducer from "./ComplexReducer";
import CounterReducer from "./CounterReducer";
import ReducerFetchData from "./ReducerFetchData";

const HookReducer = () => {
  return (
    <div className="flex flex-wrap justify-start gap-4">
      <SimpleReducer />
      <ComplexReducer />
      <CounterReducer />
      <ReducerFetchData />
    </div>
  );
};

export default HookReducer;
