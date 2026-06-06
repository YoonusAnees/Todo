import express from "express";
import todoRouter from "./route.todo.js";

const router = express.Router();

router.use("/todos", todoRouter);

export default router;