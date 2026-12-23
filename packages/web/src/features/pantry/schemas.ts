import { zodResolver } from '@hookform/resolvers/zod';
import { quantitySchema } from '@meal/contracts';
import { z } from 'zod';

export const productFormSchema = z.object({
  name: z.string().trim().min(1).max(255),
  details: quantitySchema,
});

export type ProductFormValues = z.infer<typeof productFormSchema>;

const fieldMessages: Record<string, string | ((code: string) => string)> = {
  name: 'Enter a name',
  'details.amount': (code) =>
    code === 'invalid_type' ? 'Enter an amount' : 'Amount must be more than 0',
  'details.units': 'Enter units',
};

const parseOptions: z.ParseParams = {
  path: [],
  async: false,
  errorMap: (issue, ctx) => {
    const key = issue.path.join('.');
    const message = fieldMessages[key];
    return {
      message:
        typeof message === 'function'
          ? message(issue.code)
          : (message ?? ctx.defaultError),
    };
  },
};

export const productFormResolver = zodResolver(productFormSchema, parseOptions);
