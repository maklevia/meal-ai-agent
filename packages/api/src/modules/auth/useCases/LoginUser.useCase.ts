import { UseCase } from "src/core/UseCase.base";
import { AuthErrorMessages } from "src/errors/messages/auth.messages";
import { AuthenticationError } from "src/errors/http/AuthenticationError";
import { AuthService } from "src/modules/auth/Auth.service";
import { UserDto } from "@meal/contracts";
import { toUserDto } from "src/modules/user/serializers";
import type { LoginInput } from "@meal/contracts";

type LoginResult = {
  user: UserDto;
  accessToken: string;
  refreshToken: string;
};

export class LoginUserUseCase extends UseCase<LoginInput, LoginResult> {
  private readonly authService: AuthService = new AuthService();

  async execute(options: LoginInput): Promise<LoginResult> {
    const { email, password } = options;

    const existingUser = await this.requireUserByEmail(email);

    const doPasswordsMatch = await this.authService.comparePasswords({
      passwordHash: existingUser.passwordHash!,
      givenPassword: password,
    });

    if (!doPasswordsMatch) {
      throw new AuthenticationError(AuthErrorMessages.INVALID_CREDENTIALS);
    }

    const { accessToken, refreshToken } =
      await this.authService.handleTokenCreations({ userId: existingUser.id, userRole: existingUser.role });

    return { user: toUserDto(existingUser), accessToken, refreshToken };
  }
}

