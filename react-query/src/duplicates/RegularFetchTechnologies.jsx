import axios from "axios";
import { useEffect, useState } from "react";

const RegularFetchTechnologies = () => {
  let [technologies, setTechnologies] = useState([]);
  let [isLoading, setIsLoading] = useState(false);
  let [isError, setIsError] = useState(false);

  const fetchTechnologies = () => {
    setIsLoading(true);
    axios
      .get("http://localhost:8083/technologies")
      .then((res) => {
        setTechnologies(res.data);
        setIsError(false);
      })
      .catch((err) => {
        setIsError(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchTechnologies();
  }, []);

  if (isLoading) return <h1>Please wait while we fetch info!</h1>;
  if (isError) return <h1>Oops, Something went wrong</h1>;

  return (
    <div className="tech-container">
      <h1>Regular Fetch Implementation Using Axios</h1>
      {technologies.map((technology) => (
        <div key={technology.id} className="tech-block">
          <h3>{`${technology.id}. ${technology.name}`}</h3>
          <p>{technology.description}</p>
        </div>
      ))}
    </div>
  );
};

export default RegularFetchTechnologies;
