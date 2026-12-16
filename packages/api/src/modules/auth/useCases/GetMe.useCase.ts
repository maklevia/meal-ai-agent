import { UserDto } from '@meal/contracts';
import { AuthUseCase } from 'src/core/useCases/AuthUseCase.base';
import { toUserDto } from 'src/modules/user/serializers';

export class GetMeUseCase extends AuthUseCase<void, UserDto> {
  protected async executeAuth(): Promise<UserDto> {
    return toUserDto(this.user);
  }
}
