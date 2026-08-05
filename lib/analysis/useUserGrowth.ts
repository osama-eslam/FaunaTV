"use client";

import { useAdminRpc } from "./useAdminRpc";

export type UserGrowthPoint = { day: string; count: number };

export function useUserGrowth(days = 30) {
  return useAdminRpc<UserGrowthPoint[]>("admin_user_growth", { days });
}
