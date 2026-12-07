import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { joinFamilyBodySchema } from "src/modules/family/validators";
import { JoinFamilyByInvitationLinkUseCase } from "src/modules/family/useCases/JoinFamilyByInvitationLink.useCase";

export const joinFamilyRoute = defineRoute({
  method: HttpMethod.Post,
  path: "/members",
  auth: true,
  validators: { body: joinFamilyBodySchema },
  useCase: () => new JoinFamilyByInvitationLinkUseCase(),
  map: (req) => ({ invitationToken: req.body.invitationToken }),
});
