import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authKeys } from "src/features/auth/constants";
import { authApi } from "src/features/auth/services/auth.api";

export function useLogout() {
      const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authApi.logout,
        onSuccess: () => {queryClient.setQueryData(authKeys.session, null)}
    })
}
