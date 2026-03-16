import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "", // Vide par défaut sur XAMPP/WAMP
  database: "tache_2_db",
});

export const db = drizzle(connection);
console.log("✅ Connexion à la base de données réussie !");