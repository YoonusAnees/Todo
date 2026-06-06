//Here this one is for server
import express from 'express';
import dotenv from 'dotenv';
import Database from './config/db.js';
import cors from 'cors';
import IndexRouter from './routes/index.route.js';



dotenv.config();
Database();


//This will be the instance of express
const app = express();
app.use(express.json());
app.use(cors());
//Testing Routes

app.get("/",(req,res)=>{
   res.send("Hello AIOH");
})

//Using Routes
app.use("/api",IndexRouter);


//For Starting the server
const port = 8080;
app.listen(port,()=>{
    console.log(`Server is Running on ${port}`);
})






