import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { usersRouter } from "./src/routes/users.js";
import { authRouter } from "./src/routes/auth.js";


dotenv.config();

const port=process.env.PORT;
const app=express();
const corsOptions = {
  origin: 'http://localhost:3000'
};

app.use(express.json());
app.use(cors(corsOptions));

app.use('/users', usersRouter);
app.use('/auth',authRouter);


app.listen(port,() => {
console.log(`server listening on port ${port}`);
})