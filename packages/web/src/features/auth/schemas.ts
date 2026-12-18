import { loginBodySchema, registerBodySchema } from '@meal/contracts';
import { z } from 'zod';

const PASSWORD_MIN_MESSAGE = 'Password must contain at least 8 characters';

export const loginFormSchema = loginBodySchema.extend({
  password: z.string().min(8, PASSWORD_MIN_MESSAGE),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;

export const registerFormSchema = registerBodySchema
  .extend({
    name: z.string().trim().min(1, 'Name is required').max(25),
    password: z.string().min(8, PASSWORD_MIN_MESSAGE),
    confirmPassword: z.string().min(8, PASSWORD_MIN_MESSAGE),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords don’t match',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
