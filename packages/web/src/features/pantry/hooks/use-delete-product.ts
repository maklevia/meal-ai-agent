import { useMutation, useQueryClient } from '@tanstack/react-query';
import { pantryKeys } from 'src/features/pantry/constants';
import { pantryApi } from 'src/features/pantry/services/pantry.api';

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: number) => pantryApi.delete({ productId }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: pantryKeys.all }),
  });
}
