import type { FamilyDto, ProductDto, UserDto } from '@meal/contracts';
import type { PantryView } from 'src/features/pantry/types';
import { getErrorMessage } from 'src/lib/api';
import type { ServerState } from 'src/types/server-state';

type DerivePantryViewInput = {
  user: UserDto | undefined | null;
  family: ServerState<FamilyDto>;
  products: ServerState<ProductDto[]>;
};

export function derivePantryView({
  user,
  family,
  products,
}: DerivePantryViewInput): PantryView {
  if (!user?.familyId) return { status: 'no-family' };
  if (products.phase === 'pending') return { status: 'loading' };
  if (products.phase === 'error')
    return {
      status: 'error',
      message: getErrorMessage(products.error, 'The pantry didn`t load'),
      retry: products.retry,
    };

  if (family.phase !== 'ready') return { status: 'loading' };
  if (products.data.length === 0) return { status: 'empty' };
  return {
    status: 'ready',
    products: products.data,
    productCount: products.data.length,
    familyName: family.data.name,
  };
}
