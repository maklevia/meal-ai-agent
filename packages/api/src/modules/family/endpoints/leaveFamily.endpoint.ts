import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { leaveFamilyBodySchema } from "src/modules/family/validators";
import { LeaveFamilyUseCase } from "src/modules/family/useCases/LeaveFamily.useCase";

export const leaveFamilyRoute = defineRoute({
  method: HttpMethod.Post,
  path: "/leave",
  auth: true,
  family: true,
  validators: { body: leaveFamilyBodySchema },
  useCase: () => new LeaveFamilyUseCase(),
  map: (req) => ({
    newOwnerEmail: req.body.newOwnerEmail,
  }),
});
