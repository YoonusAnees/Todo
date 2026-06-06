import {createTodoController,getAllTodosController,getTodoByIdController,updateTodoController,deleteTodoController} from '../controllers/todo.controller.js';
import express from 'express';
const router = express.Router();

router.post('/create-todo', createTodoController);
router.get('/get-all-todos', getAllTodosController);
router.get('/get/:id', getTodoByIdController);
router.put('/update-todo/:id', updateTodoController);
router.delete('/delete-todo/:id', deleteTodoController);

export default router;