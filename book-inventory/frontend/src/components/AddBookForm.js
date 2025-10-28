import React, { useState } from "react";
import { api } from "../api";

const AddBookForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
    stock: "",
    publishedYear: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/", form);
      onAdd(res.data);
      setForm({ title: "", author: "", genre: "", price: "", stock: "", publishedYear: "" });
    } catch (err) {
      alert("Error adding book");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <input name="author" placeholder="Author" value={form.author} onChange={handleChange} required />
      <input name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} required />
      <input name="price" placeholder="Price" type="number" value={form.price} onChange={handleChange} required />
      <input name="stock" placeholder="Stock" type="number" value={form.stock} onChange={handleChange} />
      <input name="publishedYear" placeholder="Year" type="number" value={form.publishedYear} onChange={handleChange} />
      <button type="submit">Add Book</button>
    </form>
  );
};

export default AddBookForm;
