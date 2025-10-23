"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const CanvasModel_1 = require("./CanvasModel");
const router = express_1.default.Router();
/**
 * POST /api/canvas/save
 * Save Fabric.js canvas data
 */
router.post("/save", async (req, res) => {
    try {
        const { name, data } = req.body;
        const canvas = new CanvasModel_1.CanvasModel({ name, data });
        await canvas.save();
        res.status(201).json({ message: "Canvas saved successfully", canvas });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to save canvas", details: err });
    }
});
/**
 * GET /api/canvas/get/:name
 * Retrieve Fabric.js canvas data by name
 */
router.get("/get/:name", async (req, res) => {
    try {
        const { name } = req.params;
        const canvas = await CanvasModel_1.CanvasModel.findOne({ name }).sort({ createdAt: -1 });
        if (!canvas) {
            return res.status(404).json({ message: "Canvas not found" });
        }
        res.status(200).json(canvas);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to retrieve canvas", details: err });
    }
});
exports.default = router;
