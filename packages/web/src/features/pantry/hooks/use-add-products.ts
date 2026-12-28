import type { ProductInput } from '@meal/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { pantryKeys } from 'src/features/pantry/constants';
import { pantryApi } from 'src/features/pantry/services/pantry.api';

export function useAddProducts() {
  const query = useQueryClient();

  return useMutation({
    mutationFn: (products: ProductInput[]) => pantryApi.add({ products }),
    onSuccess: () =>
      query.invalidateQueries({ queryKey: pantryKeys.all, refetchType: 'all' }),
  });
}
