import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth-routes.js";
import eventRoutes from "./routes/event-routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rotalar
app.use("/auth", authRoutes);
app.use("/events", eventRoutes);

export default app;