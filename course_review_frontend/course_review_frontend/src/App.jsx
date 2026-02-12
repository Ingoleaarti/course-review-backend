import { useEffect, useState } from "react";

function App() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/reviews") // backend URL
      .then((res) => res.json())
      .then((data) => {
        setReviews(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1>Course Reviews</h1>

      {loading && <p>Loading...</p>}
      {!loading && reviews.length === 0 && <p>No reviews found.</p>}

      <ul>
        {reviews.map((r) => (
          <li key={r.id}>
            <strong>Course ID:</strong> {r.course_id} |{" "}
            <strong>Rating:</strong> {r.rating} |{" "}
            <strong>Comment:</strong> {r.comment}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;


