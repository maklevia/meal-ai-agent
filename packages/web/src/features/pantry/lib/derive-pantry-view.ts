import type { FamilyDto, ProductDto, UserDto } from '@meal/contracts';
import type { PantryView } from 'src/features/pantry/types';
import { getErrorMessage } from 'src/lib/api';
import type { ServerState } from 'src/types/server-state';

type DerivePantryViewInput = {
  user: UserDto | undefined | null;
  family: ServerState<FamilyDto>;
  products: ServerState<ProductDto[]>;
  finishedProducts: ServerState<ProductDto[]>;
};

export function derivePantryView({
  user,
  family,
  products,
  finishedProducts,
}: DerivePantryViewInput): PantryView {
  if (!user?.familyId) return { status: 'no-family' };
  if (products.phase === 'pending' || finishedProducts.phase === 'pending')
    return { status: 'loading' };
  if (products.phase === 'error')
    return {
      status: 'error',
      message: getErrorMessage(products.error, 'The pantry didn`t load'),
      retry: products.retry,
    };
  if (finishedProducts.phase === 'error')
    return {
      status: 'error',
      message: getErrorMessage(finishedProducts.error, 'The pantry didn`t load'),
      retry: finishedProducts.retry,
    };

  if (family.phase !== 'ready') return { status: 'loading' };
  const current = products.data;
  const finished = finishedProducts.data;
  if (current.length === 0 && finished.length === 0)
    return { status: 'empty' };
  return {
    status: 'ready',
    products: { current, finished },
    productCount: current.length,
    familyName: family.data.name,
  };
}
