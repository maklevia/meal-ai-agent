import type { z } from 'zod';
import { ZOD_ISSUE_INVALID_TYPE } from 'src/components/forms/constants';

const fieldMessages: Record<string, string | ((code: string) => string)> = {
  name: 'Enter a name',
  'details.amount': (code) =>
    code === ZOD_ISSUE_INVALID_TYPE
      ? 'Enter an amount'
      : 'Amount must be more than 0',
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
