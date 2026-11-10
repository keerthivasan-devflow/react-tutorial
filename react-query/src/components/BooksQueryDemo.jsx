import { useQueries } from "@tanstack/react-query";
import axios from "axios";

const fetchBookById = async (id) => {
  const { data } = await axios.get(`http://localhost:8083/books/${id}`);
  return data;
};

const BooksListQueries = ({ bookIds }) => {
  const bookQueries = useQueries({
    queries: bookIds.map((id) => ({
      queryKey: ["book", id],
      queryFn: () => fetchBookById(id),
    })),
  });

  return (
    <div>
      {bookQueries.map((query, index) => (
        <div key={index}>
          {query.data && (
            <p>
              {query.data.id} - {query.data.title} | {query.data.description}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

const BooksQueryDemo = () => {
  const bookIds = [5, 8, 9];
  return (
    <div>
      <BooksListQueries bookIds={bookIds} />
    </div>
  );
};

export default BooksQueryDemo;
