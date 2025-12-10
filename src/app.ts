
import express from "express";
import bodyParser from "body-parser";
import foodRoutes from "./routes/food.routes";

const app = express();

// Middleware
app.use(bodyParser.json());

// Routes
app.use("/api/food", foodRoutes);

export default app;
