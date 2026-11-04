import "server-only";
import { PrismaClient } from "@prisma/client";

const globalForDb = globalThis as unknown as { ducksPrisma?: PrismaClient };

export const db = globalForDb.ducksPrisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForDb.ducksPrisma = db;
