import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(

    {
    title: {
        type: String,
        required: true,

    },
    description:{
        type: String,
    },
    priority:{
        type: String,
        enum: ["low", "medium", "high"],
    },
    status:{
        type: String,
        enum: ["pending", "in progress", "completed"],
        default: "pending",
    },

    isActive : {
        type : Boolean,
        default :true
    },
    createdAt:{
        type: Date,
        default: Date.now
    }
});

const Todo = mongoose.model("Todo",todoSchema);

export default Todo;