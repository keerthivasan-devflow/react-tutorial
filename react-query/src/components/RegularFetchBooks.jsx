import axios from "axios";
import { useEffect, useState } from "react";

const RegularFetchBooks = () => {
  let [isLoading, setIsLoading] = useState(false);
  let [isError, setIsError] = useState(false);
  let [error, setError] = useState("");
  let [books, setBooks] = useState([]);
  
  // let [movies, setMovies] = useState([]);
  //   useEffect(() => {
  //     axios
  //       .get("http://localhost:8083/movies")
  //       .then((res) => setMovies(res.data))
  //       .catch((err) => console.log(err));
  //   }, []);

  const fetchBooks = async () => {
    setIsLoading(true); // start loading
    try {
      const response = await axios.get("http://localhost:8083/books");
      setBooks(response.data);
      setIsError(false);
      setError(""); // clear old errors
    } catch (err) {
      setIsError(true);
      setError(err.message); // store error message
    } finally {
      setIsLoading(false); // stop loading regardless of outcome
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  if (isLoading) return <h1>Please wait while we fetch info</h1>;

  if (isError)
    return (
      <h1 className="error">
        Oops! An unexpected issue was encountered
        {error.msg}
      </h1>
    );

  return (
    <div className="">
      <h1>Regular Data Fetch Through Axios Package</h1>
      <>
        <section className="books">
          <ul>
            {books.map((book) => (
              <li key={book.id}>{book.title}</li>
            ))}
          </ul>
        </section>
      </>
    </div>
  );
};

export default RegularFetchBooks;
