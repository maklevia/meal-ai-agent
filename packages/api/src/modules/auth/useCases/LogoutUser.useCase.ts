import { AuthUseCase } from "src/core/useCases/AuthUseCase.base";
import { RefreshTokenRepository } from "src/modules/auth/repositories/RefreshToken.repository";
import type { TokenCookies } from "@meal/contracts";

type LogoutResult = void;

export class LogoutUseCase extends AuthUseCase<TokenCookies, LogoutResult> {
  private readonly refreshTokenRepository: RefreshTokenRepository = new RefreshTokenRepository();

  async executeAuth(options: TokenCookies): Promise<LogoutResult> {
    const { refreshToken } = options;

    await this.refreshTokenRepository.deleteTokenForUser(this.user.id, refreshToken);
  }
}
