import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { validatePasswordResetCodeParamsSchema } from "src/modules/auth/validators";
import { ValidatePasswordResetCodeUseCase } from "src/modules/auth/useCases/ValidatePasswordResetCode.useCase";

export const validatePasswordResetRoute = defineRoute({
  method: HttpMethod.Get,
  path: "/password-reset-code/:resetCode",
  validators: { params: validatePasswordResetCodeParamsSchema },
  useCase: () => new ValidatePasswordResetCodeUseCase(),
  map: (req) => ({ resetCode: req.params.resetCode }),
});
