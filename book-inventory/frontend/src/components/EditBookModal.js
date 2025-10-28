import React, { useState, useEffect } from "react";
import { api } from "../api";

const EditBookModal = ({ book, onClose, onUpdate }) => {
  const [form, setForm] = useState(book);

  useEffect(() => {
    setForm(book);
  }, [book]);

  if (!book) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/${book._id}`, form);
      onUpdate(res.data);
      onClose();
    } catch (err) {
      alert("Error updating book");
      console.error(err);
    }
  };

  return (
    <div style={{ background: "#eee", padding: "20px", position: "fixed", top: "20%", left: "30%" }}>
      <h3>Edit Book</h3>
      <form onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange} required />
        <input name="author" value={form.author} onChange={handleChange} required />
        <input name="genre" value={form.genre} onChange={handleChange} required />
        <input name="price" type="number" value={form.price} onChange={handleChange} required />
        <input name="stock" type="number" value={form.stock} onChange={handleChange} />
        <input name="publishedYear" type="number" value={form.publishedYear} onChange={handleChange} />
        <button type="submit">Update</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
};

export default EditBookModal;
