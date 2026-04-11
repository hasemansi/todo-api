import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { createTodo, getTodos, getTodoById, updateTodo, deleteTodo } from "../controllers/todo.controller.js";

const router = express.Router();

router.post("/", authMiddleware, createTodo);
router.get("/", authMiddleware, getTodos);
router.get("/:id", authMiddleware, getTodoById);
router.put("/:id", authMiddleware, updateTodo);
router.delete("/:id", authMiddleware, deleteTodo);

export default router;
