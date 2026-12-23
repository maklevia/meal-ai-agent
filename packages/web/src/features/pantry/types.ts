import type { ProductDto } from '@meal/contracts';

export type PantryView =
  | { status: 'no-family' }
  | { status: 'loading' }
  | { status: 'error'; message: string; retry: () => void }
  | { status: 'empty' }
  | {
      status: 'ready';
      products: {
        current: ProductDto[];
        finished: ProductDto[];
      };
      productCount: number;
      familyName: string;
    };
