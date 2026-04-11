import express from "express";
import cors from "cors"
import authRoutes from "./routes/auth.routes.js";
import todoRoutes from "./routes/todo.routes.js";
import authMiddleware from "./middleware/auth.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes)
app.use("/todos", todoRoutes);

console.log("Todo routes loaded");

app.get("/", (req, res) => {
    res.send("ToDo API Running.........!!!!");
});


app.get("/test", authMiddleware, (req, res) => {
    res.json({
        message: "Protected route working",
        userId: req.userId
    });
});

export default app;