import type { z } from 'zod';

const fieldMessages: Record<string, string | ((code: string) => string)> = {
  name: 'Enter a name',
  'details.amount': (code) =>
    code === 'invalid_type' ? 'Enter an amount' : 'Amount must be more than 0',
  'details.units': 'Enter units',
};

export const itemFormParseOptions: z.ParseParams = {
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
