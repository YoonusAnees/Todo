import {createTodoService, getAllTodosService, getTodoByIdService, updateTodoService, deleteTodoService} from '../services/service.todo.js';


export const createTodoController = async (req, res) => {
    try {
        const todo = await createTodoService(req.body);
        res.status(201).json(todo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }};

export const getAllTodosController = async (req, res) => {
    try {
        const todos = await getAllTodosService();
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }};


export const getTodoByIdController = async (req, res) => {
    try {
        const id = req.params.id;
        const todo = await getTodoByIdService(id);
        res.status(200).json(todo);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }};


   

export const updateTodoController = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const updatedTodo = await updateTodoService(id, data);
        res.status(200).json({ message: "Todo updated successfully", todo:updatedTodo });

    } catch (error) {
        res.status(404).json({message:"Error Updating Todo",error: error.message });
    }};
    

     export const deleteTodoController = async (req, res) => {
    try {
        const id = req.params.id;
        const todo = await deleteTodoService(id);
        res.status(204).end();
    } catch (error) {
        res.status(404).json({ error: error.message });
    }};