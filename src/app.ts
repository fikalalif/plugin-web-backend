import express from "express";
import cors from "cors";
import morgan from "morgan";
import { registerModules } from "./utils/registerModules";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Auto register semua module di folder src/modules/*
registerModules(app);

app.get("/", (req, res) => {
    res.json({ message: "API is running 🚀" });
});

export default app;
