import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { streakService } from "../service/streakService";
import { streakKeys } from "./streakKeys";

export function useCompleteDay() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: streakService.completeDay,
    onSuccess: (streak) => {
      queryClient.setQueryData(streakKeys.all, streak);
    },
  });
}