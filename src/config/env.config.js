import dotenv from "dotenv";

dotenv.config();

const requiredEnvVars = ["PORT", "MONGODB_URI", "NODE_ENV"];

for (const variable of requiredEnvVars) {
  if (!process.env[variable]?.trim()) {
    throw new Error(
      `Falta la variable de entorno obligatoria: ${variable}`
    );
  }
}

const PORT = Number(process.env.PORT);

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("PORT debe ser un número entero entre 1 y 65535");
}

const config = Object.freeze({
  PORT,
  MONGODB_URI: process.env.MONGODB_URI,
  NODE_ENV: process.env.NODE_ENV,
});

export default config;