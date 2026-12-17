import { config } from "dotenv";
import "dotenv/config";
import { Pool } from "pg";

const pool = new Pool ({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    max: 10,
    // Define cuántos milisegundos puede permanecer inactiva una conexión libre dentro 
    // del pool antes de cerrarse automáticamente.
    idleTimeoutMillis: 30000,
    // Define cuántos milisegundos esperará la aplicación para conseguir o abrir 
    // una conexión.
    connectionTimeoutMillis: 5000
});

export default pool;