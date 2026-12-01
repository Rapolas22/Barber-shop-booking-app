import express from "express";
import type { Request, Response } from "express";
import { errorHandler } from "./middleware/error-handler";

const app = express();

app.use(express.json());

app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({ ok: true });
});

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: { code: "NOT_FOUND", message: "Route not found" } });
});

app.use(errorHandler);

export default app;
