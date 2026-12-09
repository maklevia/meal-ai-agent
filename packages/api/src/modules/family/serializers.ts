import type { FamilyDto } from "@meal/contracts";
import type { Family } from "src/modules/family/entities/Family.entity";
import { toUserDto } from "src/modules/user/serializers";

export function toFamilyDto(family: Family): FamilyDto {
  return {
    id: family.id,
    name: family.name,
    ownerId: family.owner?.id ?? family.ownerId,
    members: (family.users ?? []).map((user) => toUserDto(user, family.id)),
    createdAt: family.createdAt.toISOString(),
    updatedAt: family.updatedAt.toISOString(),
  };
}
