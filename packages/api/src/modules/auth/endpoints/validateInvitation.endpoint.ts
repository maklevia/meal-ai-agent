import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { validateRegistrationInvitationParamsSchema } from "src/modules/auth/validators";
import { ValidateRegistrationInvitationUseCase } from "src/modules/auth/useCases/ValidateRegistrationInvitation.useCase";

export const validateInvitationRoute = defineRoute({
  method: HttpMethod.Get,
  path: "/invitation/:invitationCode/validate",
  validators: { params: validateRegistrationInvitationParamsSchema },
  useCase: () => new ValidateRegistrationInvitationUseCase(),
  map: (req) => ({ invitationCode: req.params.invitationCode }),
});
