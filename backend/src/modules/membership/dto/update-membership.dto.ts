import z from "zod";
import { CreateMembershipDtoSchema } from "./create-membeship.dto.js";

export const UpdateMembershipDtoSchema = CreateMembershipDtoSchema.partial()


export type UpdateMembershipDTOType = z.infer<typeof UpdateMembershipDtoSchema>