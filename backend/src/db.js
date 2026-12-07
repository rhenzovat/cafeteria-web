import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);
const dataDirectory = path.resolve(currentDirectory, "../data");
const databaseFile = path.join(dataDirectory, "db.json");

const emptyDatabase = {
  orders: [],
  reservations: [],
};

fs.mkdirSync(dataDirectory, { recursive: true });

if (!fs.existsSync(databaseFile)) {
  fs.writeFileSync(databaseFile, JSON.stringify(emptyDatabase, null, 2));
}

export function readDatabase() {
  const contents = fs.readFileSync(databaseFile, "utf8");
  return JSON.parse(contents);
}

export function writeDatabase(database) {
  fs.writeFileSync(databaseFile, JSON.stringify(database, null, 2));
}