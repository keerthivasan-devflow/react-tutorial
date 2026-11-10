type CollegeProps = {
  colleges: {
    id: number;
    name: string;
    location: string;
    course: string;
  }[];
};

const College = ({ colleges }: CollegeProps) => {
  return (
    <div>
      <ul>
        {colleges.map((college) => (
          <li key={college.id}>
            <span>{college.name}</span>
            <span>{college.location}</span>
            <span>{college.course}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default College;
