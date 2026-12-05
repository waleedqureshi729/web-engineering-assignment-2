
import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER || "postgres",
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_NAME || "ecommerce_test",
    password: process.env.DB_PASSWORD || "000",
    port: Number(process.env.DB_PORT || 5432)
});

export default pool;
