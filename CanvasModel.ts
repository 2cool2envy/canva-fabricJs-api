import mongoose, { Schema, Document } from "mongoose";

export interface ICanvas extends Document {
  name: string;
  data: object;
  createdAt: Date;
}

const CanvasSchema = new Schema<ICanvas>({
  name: { type: String, required: true },
  data: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const CanvasModel = mongoose.model<ICanvas>("Canvas", CanvasSchema);
