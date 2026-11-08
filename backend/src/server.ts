import express from "express";
import certificatesRouter from "./routes/certificates.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "trustchain-backend",
  });
});

app.use("/api/certificates", certificatesRouter);

app.use((_req, res) => {
  res.status(404).json({
    error: "Route not found.",
  });
});

app.listen(port, "127.0.0.1", () => {
  console.log(`TrustChain backend listening at http://127.0.0.1:${port}`);
});
