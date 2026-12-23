import { useMutation, useQueryClient } from '@tanstack/react-query';
import { pantryKeys } from 'src/features/pantry/constants';
import { pantryApi } from 'src/features/pantry/services/pantry.api';

export function useFinishProduct() {
  const query = useQueryClient();

  return useMutation({
    mutationFn: (productId: number) => pantryApi.markAsFinished({ productId }),
    onSuccess: () => query.invalidateQueries({ queryKey: pantryKeys.all }),
  });
}
