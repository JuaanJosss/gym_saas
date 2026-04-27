import { MembershipType } from "src/generated/prisma/enums.js";
import z from "zod";

export const getMembershipDtoSchema = z.object({
    id: z.number(),
    membership_type: z.enum(MembershipType),
    price: z.coerce.number()
})

export type getMembershipType = z.infer<typeof getMembershipDtoSchema>