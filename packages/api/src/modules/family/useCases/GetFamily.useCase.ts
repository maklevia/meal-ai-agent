import { FamilyDto } from '@meal/contracts';
import { FamilyUseCase } from 'src/core/useCases/FamilyUseCase.base';
import { FamilyErrorMessages, NotFoundError } from 'src/errors';
import { FamilyRepository } from 'src/modules/family/repositories/Family.repository';
import { toFamilyDto } from 'src/modules/family/serializers';

export class GetFamilyUseCase extends FamilyUseCase<void, FamilyDto> {
  private readonly familyRepository: FamilyRepository = new FamilyRepository();

  async executeFamily(): Promise<FamilyDto> {
    const family = await this.familyRepository.getFamily(this.user.family.id);
    if (!family) {
      throw new NotFoundError(FamilyErrorMessages.FAMILY_NOT_FOUND);
    }

    return toFamilyDto(family);
  }
}
