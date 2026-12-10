import { JwtPayload } from "jsonwebtoken";
import { UserRole } from "@meal/contracts";

export interface AppJwtPayload extends JwtPayload {
    userId: number,
    userRole: UserRole,
}