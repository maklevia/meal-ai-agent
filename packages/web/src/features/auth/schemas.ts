import { loginBodySchema, registerBodySchema } from '@meal/contracts';
import { z } from 'zod';
import { MESSAGES, PASSWORD_MIN_LENGTH } from 'src/features/auth/constants';

const passwordSchema = z
  .string()
  .min(PASSWORD_MIN_LENGTH, MESSAGES.passwordMinLength);

export const loginFormSchema = loginBodySchema.extend({
  password: passwordSchema,
});

export const registerFormSchema = registerBodySchema
  .extend({
    name: z.string().trim().min(1, MESSAGES.nameRequired).max(25),
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: MESSAGES.passwordsDoNotMatch,
    path: ['confirmPassword'],
  });
