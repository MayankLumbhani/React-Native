import express from 'express';
import authRouter from "./route/auth.route.js";

const app = express();

console.log("Express : ",express());

app.use(express.json());

app.use("/api/auth", authRouter);

export default app;