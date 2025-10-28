import React from "react";

const DeleteConfirmation = ({ book, onCancel, onConfirm }) => {
  if (!book) return null;

  return (
    <div style={{ background: "#eee", padding: "20px", position: "fixed", top: "20%", left: "30%" }}>
      <p>Are you sure you want to delete <b>{book.title}</b>?</p>
      <button onClick={() => onConfirm(book._id)}>Yes</button>
      <button onClick={onCancel}>No</button>
    </div>
  );
};

export default DeleteConfirmation;
