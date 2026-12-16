import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authKeys } from "src/features/auth/constants";
import { authApi } from "src/features/auth/services/auth.api";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    // onSettled, not onSuccess: a failed logout request must still clear local state.
    onSettled: () => {
      queryClient.setQueryData(authKeys.session, null);
      // When more features cache per-user data, clear them here:
      // queryClient.clear();
    },
  });
}
