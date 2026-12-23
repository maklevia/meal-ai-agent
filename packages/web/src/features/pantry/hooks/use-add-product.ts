import type { AddProductsInput } from "@meal/contracts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pantryKeys } from "src/features/pantry/constants";
import { pantryApi } from "src/features/pantry/services/pantry.api";

export function useAddProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (products: AddProductsInput) => pantryApi.add(products),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: pantryKeys.all})
        },
    })
}