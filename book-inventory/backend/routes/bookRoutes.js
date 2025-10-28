import express from "express";
import { addBook, getBooks, updateBook, deleteBook } from "../controllers/bookController.js";

const router = express.Router();

router.route("/")
  .get(getBooks)
  .post(addBook);

router.route("/:id")
  .put(updateBook)
  .delete(deleteBook);

export default router;
