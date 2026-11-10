type PersonProps = {
  person: {
    firstname: string;
    lastname: string;
  };
};

const Person = ({ person }: PersonProps) => {
  return (
    <div>
      <h1>
        {person.firstname} {person.lastname}
      </h1>
    </div>
  );
};

export default Person;
