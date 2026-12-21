import { AuthUseCase } from "src/core/useCases/AuthUseCase.base";
import { AuthErrorMessages } from "src/errors/messages/auth.messages";
import { AuthenticationError } from "src/errors/http/AuthenticationError";
import { AuthService } from "src/modules/auth/Auth.service";
import { RefreshTokenRepository } from "src/modules/auth/repositories/RefreshToken.repository";
import type { ChangePasswordInput } from "@meal/contracts";

type ChangePasswordResult = void;

export class ChangePasswordUseCase extends AuthUseCase<
  ChangePasswordInput & { currentRefreshToken: string },
  ChangePasswordResult
> {
  private readonly authService: AuthService = new AuthService();
  private readonly refreshTokenRepository: RefreshTokenRepository = new RefreshTokenRepository();

  async executeAuth(options: ChangePasswordInput & { currentRefreshToken: string }): Promise<ChangePasswordResult> {
    const { oldPassword, newPassword, currentRefreshToken } = options;

    const existingUser =
      await this.userRepository.findUserForPasswordChange(this.user.id);

    if (!existingUser || !existingUser.passwordHash) {
      throw new AuthenticationError(AuthErrorMessages.INVALID_CREDENTIALS);
    }

    const doPasswordsMatch = await this.authService.comparePasswords({
      givenPassword: oldPassword,
      passwordHash: existingUser.passwordHash,
    });

    if (!doPasswordsMatch) {
      throw new AuthenticationError(AuthErrorMessages.OLD_PASSWORD_INVALID);
    }

    const newPasswordHash = await this.authService.hashPassword(newPassword);

    await this.userRepository.updatePassword({
      userId: existingUser.id,
      newPasswordHash,
    });

    await this.refreshTokenRepository.deleteAllUserTokensExcept({userId: existingUser.id, tokenToKeep: currentRefreshToken});
    
    return;
  }
}
