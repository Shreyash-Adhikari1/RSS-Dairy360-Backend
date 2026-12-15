import path from "path";
import express, { Application } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { CORS_ORIGINS } from "./config/env";

const app: Application = express();
const corsOptions = {
  origin: CORS_ORIGINS,
  credentials: true,
};

app.use(cors(corsOptions));

// app.use("/uploads", express.static(path.join(__dirname, "../uploads"))); // static file serving

// Middleware
app.use(bodyParser.json());

export default app;
