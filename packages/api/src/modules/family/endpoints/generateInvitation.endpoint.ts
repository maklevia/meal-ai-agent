import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { GenerateFamilyInvitationLinkUseCase } from "src/modules/family/useCases/GenerateFamilyInvitationLink.useCase";

export const generateInvitationRoute = defineRoute({
  method: HttpMethod.Put,
  path: "/invitation",
  auth: true,
  family: true,
  owner: true,
  useCase: () => new GenerateFamilyInvitationLinkUseCase(),
});
