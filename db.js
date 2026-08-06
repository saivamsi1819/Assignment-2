const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

const envPath = path.join(__dirname, ".env");

if (fs.existsSync(envPath)) {
    const envFile = fs.readFileSync(envPath, "utf8");

    envFile.split(/\r?\n/).forEach((line) => {
        const trimmedLine = line.trim();

        if (!trimmedLine || trimmedLine.startsWith("#")) {
            return;
        }

        const equalIndex = trimmedLine.indexOf("=");

        if (equalIndex === -1) {
            return;
        }

        const key = trimmedLine.slice(0, equalIndex).trim();
        const value = trimmedLine.slice(equalIndex + 1).trim();

        if (!process.env[key]) {
            process.env[key] = value;
        }
    });
}

const requiredEnvVars = ["DB_USER", "DB_PASSWORD"];
const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);

if (missingEnvVars.length > 0) {
    throw new Error(
        `Missing database environment variable(s): ${missingEnvVars.join(", ")}. Create a .env file using .env.example.`
    );
}

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_NAME || "flyrank",
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT) || 5432
});

module.exports = pool;
