import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { connectDB } from "./db";
import canvasRoutes from "./canvasRoutes";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
  });
  
// Routes
app.use("/api/canvas", canvasRoutes);

// Connect DB and start server
connectDB();

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
