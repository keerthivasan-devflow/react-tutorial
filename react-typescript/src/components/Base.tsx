import { NameProps } from "./Derived";

type ComponentProps = {
  component: React.ComponentType<NameProps>;
};

const Base = ({ component: DerivedComponent }: ComponentProps) => {
  return (
    <div>
      <h1> Base Component</h1>
      <DerivedComponent name={"Hardik Pandiya"} />
    </div>
  );
};

export default Base;
