import dotenv from "dotenv";

dotenv.config();

const databaseName = process.env.DB_NAME || "genficha";
console.log(`Connecting to database: ${databaseName}`);

export const env = {
  port: process.env.PORT || 3000,
  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || null,
    database: databaseName,
  },
  jwt: {
    secret: process.env.JWT_SECRET || "changeme",
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  },
  adminEmails: (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
};
