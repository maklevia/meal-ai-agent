import { loginBodySchema, registerBodySchema } from '@meal/contracts';
import { z } from 'zod';

const passwordSchema = z
  .string()
  .min(8, 'Password must contain at least 8 characters');

export const loginFormSchema = loginBodySchema.extend({
  password: passwordSchema,
});

export const registerFormSchema = registerBodySchema
  .extend({
    name: z.string().trim().min(1, 'Name is required').max(25),
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords don’t match',
    path: ['confirmPassword'],
  });
