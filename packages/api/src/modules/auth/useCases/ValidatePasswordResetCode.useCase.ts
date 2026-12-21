import { UseCase } from "src/core/UseCase.base";
import { AuthService } from "src/modules/auth/Auth.service";
import type { ValidatePasswordResetCodeInput } from "@meal/contracts";

type ValidatePasswordResetCodeResult = void;

export class ValidatePasswordResetCodeUseCase extends UseCase<
  ValidatePasswordResetCodeInput,
  ValidatePasswordResetCodeResult
> {
  private readonly authService: AuthService = new AuthService();

  async execute(
    options: ValidatePasswordResetCodeInput,
  ): Promise<ValidatePasswordResetCodeResult> {
    const { resetCode } = options;

    await this.authService.assertValidResetCode(resetCode);
  }
}
