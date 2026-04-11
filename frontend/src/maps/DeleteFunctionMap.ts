import { deleteMember } from "../services/members.service";
import { ServiceMapT } from "../types/map-service.types";

export const FnDeleteMap = {
    'member': deleteMember
} as const;


export type FnDeleteMapT = keyof typeof FnDeleteMap;