const { Pool } = require("pg");
require("dotenv").config();

// На Vercel используем DATABASE_URL из Supabase Transaction Pooler.
// Локально продолжаем подключаться через DB_HOST / DB_PORT / DB_USER и т.д.
const useDatabaseUrl = Boolean(process.env.DATABASE_URL);

const poolConfig = useDatabaseUrl
  ? {
      connectionString: process.env.DATABASE_URL,
      // Для облачного подключения Supabase требуется SSL.
      ssl: { rejectUnauthorized: false },
      // Для serverless-функций и Transaction Pooler достаточно одного соединения.
      max: 1,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 15000,
    }
  : {
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT || 5416),
      user: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "cargogo",
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    };

const pool = new Pool(poolConfig);

pool.on("connect", () => {
  console.log(
    useDatabaseUrl
      ? "Подключено к облачной PostgreSQL (Supabase)"
      : "Подключено к локальной PostgreSQL"
  );
});

pool.on("error", (err) => {
  console.error("Ошибка подключения к БД:", err);
});

module.exports = pool;
