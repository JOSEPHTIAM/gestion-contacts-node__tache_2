import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  schema: "./src/db/schema.js", // Chemin vers tes tables
  out: "./drizzle",            // Dossier où seront générés les fichiers SQL
  dialect: "mysql",            // On précise qu'on utilise MySQL
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});