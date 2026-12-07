import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { GetFamilyInvitationLinkUseCase } from "src/modules/family/useCases/GetFamilyInvitationLink.useCase";

export const getInvitationRoute = defineRoute({
  method: HttpMethod.Get,
  path: "/invitation",
  auth: true,
  family: true,
  owner: true,
  useCase: () => new GetFamilyInvitationLinkUseCase(),
});
