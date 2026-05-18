import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/books", form);
      alert("Book Added Successfully");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Failed to add book");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Add Book</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        /><br /><br />

        <input
          placeholder="Author"
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        /><br /><br />

        <input
          placeholder="Category"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        /><br /><br />

        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;