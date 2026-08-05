"use client";

import { useAdminRpc } from "./useAdminRpc";

export type TableStat = { table: string; rows: number; size_bytes: number };
export type DatabaseStats = { tables: TableStat[]; storage_bytes: number };

export function useDatabaseStats() {
  return useAdminRpc<DatabaseStats>("admin_database_stats");
}
