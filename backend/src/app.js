import express from "express";
import cors from "cors";
import morgan from "morgan";
import travelRequestsRouter from "./routes/travelRequests.routes.js";

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/requests", travelRequestsRouter);

app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    message: err.message || "Internal Server Error",
    details: err.details || null,
  });
});

export default app;