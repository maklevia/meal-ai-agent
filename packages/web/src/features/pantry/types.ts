import type { ProductDto } from '@meal/contracts';
import { ViewStatus } from 'src/types/view';

export type PantryView =
  | { status: typeof ViewStatus.NoFamily }
  | { status: typeof ViewStatus.Loading }
  | { status: typeof ViewStatus.Error; message: string; retry: () => void }
  | { status: typeof ViewStatus.Empty }
  | {
      status: typeof ViewStatus.Ready;
      products: {
        current: ProductDto[];
        finished: ProductDto[];
      };
      productCount: number;
      familyName: string;
    };
