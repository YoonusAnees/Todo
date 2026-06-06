import Todo from "../models/models.todo.js";

export const createTodoService = async (data) => {
    try {
        const todo = new Todo(data);
        await todo.save();
        return todo;
    } catch (error) {
        throw new Error("Error creating todo: " + error.message);
    }};

export const getAllTodosService = async () => {
    try {
        const todos = await Todo.find({ isActive: { $ne: false } });
        return todos;
    } catch (error) {
        throw new Error("Error fetching todos: " + error.message);
    }
};

export const getTodoByIdService = async (id) => {
    try {
        const todo = await Todo.findById(id);
        if (!todo) {
            throw new Error("Todo not found");
        }
        return todo;
    } catch (error) {
        throw new Error("Error fetching todo: " + error.message);
    }};

export const updateTodoService = async (id, data) => {
    try {
        const todo = await Todo.findByIdAndUpdate(id, data, { new: true });
        if (!todo) {
            throw new Error("Todo not found");
        }
        return todo;
    } catch (error) {
        throw new Error("Error updating todo: " + error.message);
    }};

export const deleteTodoService = async (id) => {
    try {
        const todo = await Todo.findByIdAndUpdate(
            id,
            { $set: { isActive: false } },
            { new: true }
        );

        if (!todo) {
            throw new Error("Todo not found");
        }

        return todo;
    } catch (error) {
        throw new Error("Error deleting todo: " + error.message);
    }
};