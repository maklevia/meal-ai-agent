import { AuthUseCase } from "src/core/useCases/AuthUseCase.base";
import { ConflictError } from "src/errors";
import { FamilyErrorMessages } from "src/errors/messages/family.messages";
import { NotFoundError } from "src/errors/http/NotFoundError";
import { FamilyRepository } from "src/modules/family/repositories/Family.repository";
import type { JoinFamilyInput } from "@meal/contracts";

type JoinFamilyByInvitationLinkResult = void;

export class JoinFamilyByInvitationLinkUseCase extends AuthUseCase<
  JoinFamilyInput,
  JoinFamilyByInvitationLinkResult
> {
  private readonly familyRepository: FamilyRepository = new FamilyRepository();

  override async executeAuth(
    options: JoinFamilyInput,
  ): Promise<JoinFamilyByInvitationLinkResult> {
    const { invitationToken } = options;

    if (this.user.family) {
      throw new ConflictError(FamilyErrorMessages.USER_ALREADY_IN_FAMILY);
    }

    const familyByInvitation =
      await this.familyRepository.findInvitationByToken(invitationToken);
    if (!familyByInvitation) {
      throw new NotFoundError(FamilyErrorMessages.INVITATION_LINK_INVALID);
    }

    await this.userRepository.updateUserFamily({
      userId: this.user.id,
      familyId: familyByInvitation.id,
    });
  }
}
