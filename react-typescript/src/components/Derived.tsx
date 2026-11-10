export type NameProps = {
  name: string;
};

const Derived = ({ name }: NameProps) => {
  return (
    <div>
      <h1> Derived Component - {name}</h1>
    </div>
  );
};

export default Derived;
