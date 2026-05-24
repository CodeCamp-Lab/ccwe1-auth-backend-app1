import express from "express";
import authRoutes from './routes/auth.routes.js'
import errorHandler from "./midlewares/errorHandler.js";
import cors from "cors"

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(
    cors({
        origin: "http://localhost:5173"
    })
)

app.get("/", (req, res)=> {
    res.send("Welcome Api v0.1.0");
})

app.use("/auth", authRoutes);

app.use(errorHandler);

app.listen(PORT, ()=> {
    console.log(`Server is running at http://localhost:${PORT}`);
})