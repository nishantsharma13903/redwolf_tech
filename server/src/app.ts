import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";
import notFoundMiddleware from "./middlewares/not-found.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import v1Routes from "./routes/v1.routes.js";

const app: Express = express();

app.use(helmet());

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  })
);

// app.use(express.json({limit : ""}));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/test", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Product Management API is running",
  });
});

app.use("/api/v1", v1Routes);

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;
