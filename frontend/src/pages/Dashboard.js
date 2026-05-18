import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchBooks = async () => {
    const res = await API.get("/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const borrowBook = async (id) => {
    await API.post(`/borrow/${id}`);
    fetchBooks();
  };

  const returnBook = async (id) => {
    await API.put(`/borrow/return/${id}`);
    fetchBooks();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Welcome, {user?.name}</h2>
      <button onClick={logout}>Logout</button>
      {user?.role === "admin" && (
        <>
          <br /><br />
          <button onClick={() => navigate("/add-book")}>Add Book</button>
        </>
      )}
      <h3>Books</h3>
      {books.map((book) => (
        <div key={book._id} style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px" }}>
          <p><b>{book.title}</b> by {book.author}</p>
          <p>Category: {book.category}</p>
          <p>Status: {book.available ? "Available" : "Borrowed"}</p>

          {book.available ? (
            <button onClick={() => borrowBook(book._id)}>Borrow</button>
          ) : (
            <button onClick={() => returnBook(book._id)}>Return</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;