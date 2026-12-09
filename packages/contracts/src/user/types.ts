import type { SpecialDiet, UserRole } from "src/user/constants";

export interface UserDto {
  id: number;
  name: string;
  role: UserRole;
  email: string;
  familyId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferencesDto {
  id: number;
  height: number;
  weight: number;
  age: number;
  kcalPerDay: number;
  specialDiet: SpecialDiet;
}
