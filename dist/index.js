"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const body_parser_1 = __importDefault(require("body-parser"));
const db_1 = require("./db");
const canvasRoutes_1 = __importDefault(require("./canvasRoutes"));
const app = (0, express_1.default)();
const PORT = 5000;
// Middleware
app.use((0, cors_1.default)({ origin: "http://localhost:3000" }));
app.use(body_parser_1.default.json());
// Routes
app.use("/api/canvas", canvasRoutes_1.default);
// Connect DB and start server
(0, db_1.connectDB)();
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
