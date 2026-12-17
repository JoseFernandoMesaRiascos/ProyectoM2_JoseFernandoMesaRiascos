import "dotenv/config";
import pool from "./config.js";

async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log("✅ Coneccion exitosa a PostgreSQL");
        console.log("Hora del servidor", result.rows[0].now);
    } catch (error) {
        console.log("❌ Error del servidor: ", error.message);
        // Garantiza que el pool se cierre después de terminar la prueba.
    } finally {
        await pool.end();
    }
}

testConnection()