import dotenv from "dotenv";

dotenv.config();

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

export const PORT = process.env.PORT || "5000";

export const FRONTEND_BASE_URL = trimTrailingSlash(
  process.env.FRONTEND_BASE_URL || process.env.CLIENT_URL || "",
);

export const CORS_ORIGINS = (
  process.env.CORS_ORIGINS ||
  process.env.CORS_ORIGIN ||
  FRONTEND_BASE_URL
)
  .split(",")
  .map((origin) => trimTrailingSlash(origin.trim()))
  .filter(Boolean);
