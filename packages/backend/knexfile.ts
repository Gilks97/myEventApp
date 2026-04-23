import type { Knex } from "knex";
import * as dotenv from "dotenv";
import path from "path";

// This forces it to look for the .env file in the current folder (backend)
dotenv.config({ path: path.resolve(__dirname, ".env") });

console.log("DB_PASSWORD Check:", process.env.DB_PASSWORD ? "Found it!" : "Not found!");

const config: { [key: string]: Knex.Config } = {
  development: {
    client: "pg", // PostgreSQL driver
    connection: {
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER, 
      password: process.env.DB_PASSWORD,  
      database: process.env.DB_NAME,  
    },
    migrations: {
      directory: "./src/db/migrations",
      extension: "ts",
    },
    seeds: {
      directory: "./src/db/seeds",
    }
  },
};

export default config;
