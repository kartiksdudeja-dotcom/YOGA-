import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logDir = path.join(__dirname, "../logs");

if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

const logToFile = (level, message) => {
    const timestamp = new Date().toISOString();
    const logLine = `[${timestamp}] [${level}] ${message}\n`;

    const logFile = path.join(logDir, "app.log");
    fs.appendFileSync(logFile, logLine);
};

const logger = {
    info: (message) => {
        console.log(`[INFO] ${message}`);
        logToFile("INFO", message);
    },

    error: (message) => {
        console.error(`[ERROR] ${message}`);
        logToFile("ERROR", message);
    },

    warn: (message) => {
        console.warn(`[WARN] ${message}`);
        logToFile("WARN", message);
    },
};

export default logger;
