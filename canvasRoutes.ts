import express, { Request, Response } from "express";
import { CanvasModel } from "./CanvasModel";

const router = express.Router();

/**
 * POST /api/canvas/save
 * Save Fabric.js canvas data
 */
router.post("/save", async (req: Request, res: Response) => {
  try {
    const { name, data } = req.body;
    const canvas = new CanvasModel({ name, data });
    await canvas.save();
    res.status(201).json({ message: "Canvas saved successfully", canvas });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save canvas", details: err });
  }
});

/**
 * GET /api/canvas/get/:name
 * Retrieve Fabric.js canvas data by name
 */
router.get("/get/:name", async (req: Request, res: Response) => {
  try {
    const { name } = req.params;
    const canvas = await CanvasModel.findOne({ name }).sort({ createdAt: -1 });
    if (!canvas) {
      return res.status(404).json({ message: "Canvas not found" });
    }
    res.status(200).json(canvas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to retrieve canvas", details: err });
  }
});

export default router;
