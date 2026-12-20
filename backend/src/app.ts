import express, { type ErrorRequestHandler } from "express";
import certificatesRouter from "./routes/certificates.js";

export const app = express();
const allowedOrigins = new Set((process.env.ALLOWED_ORIGINS ?? "").split(",").map(s => s.trim()).filter(Boolean));
app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});
app.use((req, res, next) => {
  const origin = req.get("origin");
  if (origin && allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.vary("Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
  if (req.method === "OPTIONS") { res.sendStatus(204); return; }
  next();
});
app.use(express.json({ limit: "16kb" }));
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "trustchain-backend" });
});
app.use("/api/certificates", certificatesRouter);
app.use((_req, res) => { res.status(404).json({ error: "Route not found." }); });
const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const status = error.status === 400 || error.status === 413 ? error.status : 500;
  if (status === 500) console.error("Request failed", error);
  res.status(status).json({ error: status === 400 ? "Invalid JSON body." : status === 413 ? "Request body too large." : "Internal server error." });
};
app.use(errorHandler);
export default app;
