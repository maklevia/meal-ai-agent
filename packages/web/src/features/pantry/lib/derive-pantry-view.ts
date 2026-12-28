import type { FamilyDto, ProductDto, UserDto } from '@meal/contracts';
import { MESSAGES } from 'src/features/pantry/constants';
import type { PantryView } from 'src/features/pantry/types';
import { getErrorMessage } from 'src/lib/api';
import { ServerPhase, type ServerState } from 'src/types/server-state';
import { ViewStatus } from 'src/types/view';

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
  if (!user?.familyId) return { status: ViewStatus.NoFamily };
  if (
    products.phase === ServerPhase.Pending ||
    finishedProducts.phase === ServerPhase.Pending
  )
    return { status: ViewStatus.Loading };
  if (products.phase === ServerPhase.Error)
    return {
      status: ViewStatus.Error,
      message: getErrorMessage(products.error, MESSAGES.loadError),
      retry: products.retry,
    };
  if (finishedProducts.phase === ServerPhase.Error)
    return {
      status: ViewStatus.Error,
      message: getErrorMessage(finishedProducts.error, MESSAGES.loadError),
      retry: finishedProducts.retry,
    };

  if (family.phase === ServerPhase.Error)
    return {
      status: ViewStatus.Error,
      message: getErrorMessage(family.error, MESSAGES.loadError),
      retry: family.retry,
    };
  if (family.phase !== ServerPhase.Ready) return { status: ViewStatus.Loading };
  const current = products.data;
  const finished = finishedProducts.data;
  if (current.length === 0 && finished.length === 0)
    return { status: ViewStatus.Empty };
  return {
    status: ViewStatus.Ready,
    products: { current, finished },
    productCount: current.length,
    familyName: family.data.name,
  };
}
