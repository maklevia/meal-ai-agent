import { registerBodySchema } from '@meal/contracts';
import { z } from 'zod';

/**
 * Client-only register form schema: the contract schema plus a confirm-password
 * field. `confirmPassword` is stripped before submit and never sent to the api.
 */
export const registerFormSchema = registerBodySchema
  .extend({
    confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
