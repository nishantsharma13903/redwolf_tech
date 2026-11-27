
import dotenv from "dotenv";
dotenv.config();

const requiredVariables = [
  "PORT",
  "DATABASE_URL",
  "FRONTEND_URL",
] as const;

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing some environment variable: ${variable}`
    );
  }
}

const port = Number(process.env.PORT) || 5000;

export const env = {
  PORT: port,
  DATABASE_URL: process.env.DATABASE_URL!,
  FRONTEND_URL: process.env.FRONTEND_URL!,
};
