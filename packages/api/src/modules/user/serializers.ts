import type { UserDto, UserPreferencesDto } from "@meal/contracts";
import type { User } from "src/modules/user/entities/User.entity";
import type { UserPreferences } from "src/modules/user/entities/UserPreferences.entity";

export function toUserDto(
  user: User,
  familyId: number | null = user.family?.id ?? null,
): UserDto {
  return {
    id: user.id,
    name: user.name,
    role: user.role,
    email: user.email,
    familyId,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

export function toUserPreferencesDto(
  preferences: UserPreferences,
): UserPreferencesDto {
  return {
    id: preferences.id,
    height: preferences.height,
    weight: preferences.weight,
    age: preferences.age,
    kcalPerDay: preferences.kcalPerDay,
    specialDiet: preferences.specialDiet,
  };
}
