import { Router } from "express";
import {
  addTodo,
  getTodos,
  updateTodo,
  deleteTodo,
} from "../controllers/todo.controller.js";

const router = Router();

router
  .post("/add", addTodo)
  .get("/get", getTodos)
  .put("/update/:id", updateTodo)
  .delete("/delete/:id", deleteTodo);

export default router;

