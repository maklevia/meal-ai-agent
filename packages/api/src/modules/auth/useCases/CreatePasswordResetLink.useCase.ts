import { randomUUID } from "crypto";
import { UseCase } from "src/core/UseCase.base";
import { AuthErrorMessages } from "src/errors/messages/auth.messages";
import { NotFoundError } from "src/errors/http/NotFoundError";
import { AuthService } from "src/modules/auth/Auth.service";
import { RESET_CODE_EXPIRES_IN_HOURS } from "src/modules/auth/constants";
import { PasswordResetCodeRepository } from "src/modules/auth/repositories/PasswordResetCode.repository";
import type { CreatePasswordResetLinkInput } from "@meal/contracts";

type CreatePasswordResetLinkResult = {
  passwordResetLink: string;
};

export class CreatePasswordResetLinkUseCase extends UseCase<
  CreatePasswordResetLinkInput,
  CreatePasswordResetLinkResult
> {
    private readonly authService: AuthService = new AuthService();
    private readonly passwordResetLinkRepository: PasswordResetCodeRepository = new PasswordResetCodeRepository();

    async execute(options: CreatePasswordResetLinkInput): Promise<CreatePasswordResetLinkResult> {
        const { email } = options;

        const user = await this.userRepository.findUserByEmail(email);
        if (!user) {
            throw new NotFoundError(AuthErrorMessages.USER_EMAIL_NOT_REGISTERED)
        };

        const rawResetCode = randomUUID();
        const hashedResetCode =  this.authService.hashString(rawResetCode);

        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + RESET_CODE_EXPIRES_IN_HOURS);

        await this.passwordResetLinkRepository.deleteAllUserResetCodes(user.id);
        await this.passwordResetLinkRepository.createPasswordResetCode({codeHash: hashedResetCode, expiresAt, userId: user.id});

        const resetLink = `${this.env.CLIENT_ORIGIN}/resetPassword?token=${rawResetCode}`;
        return {passwordResetLink: resetLink};
    }
}
