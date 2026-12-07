import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { kickMemberParamsSchema } from "src/modules/family/validators";
import { KickFamilyMemberUseCase } from "src/modules/family/useCases/KickFamilyMember.useCase";

export const kickMemberRoute = defineRoute({
  method: HttpMethod.Delete,
  path: "/members/:email",
  auth: true,
  family: true,
  owner: true,
  validators: { params: kickMemberParamsSchema },
  useCase: () => new KickFamilyMemberUseCase(),
  map: (req) => ({
    memberEmail: req.params.email,
  }),
});
