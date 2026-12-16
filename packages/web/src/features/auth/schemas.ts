import { registerBodySchema } from '@meal/contracts';
import { z } from 'zod';

export const registerFormSchema = registerBodySchema
  .extend({
    confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
