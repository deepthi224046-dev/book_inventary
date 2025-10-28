import React, { useState, useEffect } from "react";
import { api } from "./api";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";
import EditBookModal from "./components/EditBookModal";
import DeleteConfirmation from "./components/DeleteConfirmation";

function App() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [deleteBook, setDeleteBook] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = (newBook) => {
    setBooks([...books, newBook]);
  };

  const handleUpdate = (updatedBook) => {
    setBooks(books.map(b => b._id === updatedBook._id ? updatedBook : b));
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/${id}`);
      setBooks(books.filter(b => b._id !== id));
      setDeleteBook(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Inventory</h1>
      <AddBookForm onAdd={handleAdd} />
      <BookList books={books} onEdit={setEditBook} onDelete={setDeleteBook} />
      <EditBookModal book={editBook} onClose={() => setEditBook(null)} onUpdate={handleUpdate} />
      <DeleteConfirmation book={deleteBook} onCancel={() => setDeleteBook(null)} onConfirm={handleDelete} />
    </div>
  );
}

export default App;
