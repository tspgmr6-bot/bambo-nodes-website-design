import "server-only"

import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "./schema"

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error("DATABASE_URL is required to connect to the hosting database.")
}

type DatabaseGlobal = typeof globalThis & {
  hostingDatabasePool?: Pool
}

const databaseGlobal = globalThis as DatabaseGlobal

export const pool =
  databaseGlobal.hostingDatabasePool ??
  new Pool({
    connectionString,
    max: 5,
  })

if (process.env.NODE_ENV !== "production") {
  databaseGlobal.hostingDatabasePool = pool
}

export const db = drizzle(pool, { schema })
