import { randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { TrackingRecord } from "./request-types";

let database: DatabaseSync | undefined;

function getDatabase() {
  if (database) return database;

  const path = resolve(/*turbopackIgnore: true*/ process.env.REQUEST_DB_PATH || "data/requests.sqlite");
  mkdirSync(dirname(path), { recursive: true });
  const connection = new DatabaseSync(path);
  try {
    connection.exec(`
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS requests (
        code TEXT PRIMARY KEY,
        device TEXT NOT NULL,
        created_at TEXT NOT NULL
      ) STRICT;
    `);
  } catch (error) {
    connection.close();
    throw error;
  }

  database = connection;
  return database;
}

export function storeRequest(device: string) {
  const createdAt = new Date();
  const year = createdAt.getUTCFullYear();
  const code = `PS-${year}-${randomBytes(12).toString("hex").toUpperCase()}`;
  getDatabase().prepare("INSERT INTO requests (code, device, created_at) VALUES (?, ?, ?)")
    .run(code, device, createdAt.toISOString());
  return code;
}

export function findRequest(code: string): TrackingRecord | undefined {
  const record = getDatabase().prepare("SELECT code, device, created_at AS createdAt FROM requests WHERE code = ?")
    .get(code) as TrackingRecord | undefined;
  return record && { ...record };
}
