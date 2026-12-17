import { apiFetch } from "@/lib/api-client";
import { Streak } from "../types/streak";


export const streakService = {
  getStreak: () => apiFetch<Streak>("/streak"),

  completeDay: () => apiFetch<Streak>("/streak/complete", { method: "POST" }),
};