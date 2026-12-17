import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { streakService } from "../service/streakService";
import { streakKeys } from "./streakKeys";

export function useStreak() {
  return useQuery({
    queryKey: streakKeys.all,
    queryFn: streakService.getStreak,
    staleTime: 60_000, // 1 min
  });
}