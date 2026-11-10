import { useState } from "react";

const RenderProp = ({ render }) => {
  const [count, setCount] = useState(0);

  const UpdateCount = () => {
    setCount(count + 1);
  };

  return render(count, UpdateCount);
};

export default RenderProp;
