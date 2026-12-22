import type { FamilyDto } from "@meal/contracts";
import { FAMILY_ENDPOINTS } from "src/features/family/constants";
import { apiRequest } from "src/lib/api";
import { HTTP_METHOD } from "src/lib/api/constants";

export const familyApi = {
    current: () => 
        apiRequest<FamilyDto>({
            method: HTTP_METHOD.Get,
            url: FAMILY_ENDPOINTS.current,
        })
}