import { UseCase } from "src/core/UseCase.base";
import { AuthErrorMessages } from "src/errors/messages/auth.messages";
import { AuthenticationError } from "src/errors/http/AuthenticationError";
import { AuthService } from "src/modules/auth/Auth.service";
import { RefreshTokenRepository } from "src/modules/auth/repositories/RefreshToken.repository";
import type { TokenCookies } from "@meal/contracts";

type RefreshResult = {
  accessToken: string;
};

export class RefreshUseCase extends UseCase<TokenCookies, RefreshResult> {
  private readonly refreshTokenRepository: RefreshTokenRepository = new RefreshTokenRepository();
  private readonly authService: AuthService = new AuthService();

  async execute(options: TokenCookies): Promise<RefreshResult> {
    const { refreshToken } = options;

    const {userId, userRole} = this.authService.validateRefreshToken(refreshToken);

    const storedRefreshToken =
      await this.refreshTokenRepository.findByToken(refreshToken);

    if (
      !storedRefreshToken ||
      storedRefreshToken.user.id !== userId ||
      storedRefreshToken.expiresAt < new Date()
    ) {
      throw new AuthenticationError(AuthErrorMessages.INVALID_TOKEN);
    }

    const accessToken = this.authService.generateAccessToken({userId, userRole});
    return { accessToken };
  }
}
