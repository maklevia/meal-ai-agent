import type { UserDto } from "src/user/types";

export interface FamilyDto {
  id: number;
  name: string;
  ownerId: number;
  members: UserDto[];
  createdAt: string;
  updatedAt: string;
}

export interface FamilyInvitationDto {
  invitationLink: string;
}
