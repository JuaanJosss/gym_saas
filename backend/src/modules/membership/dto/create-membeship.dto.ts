import z from 'zod';
import { MembershipType } from './../../../generated/prisma/enums.js';

export const CreateMembershipDtoSchema = z.object({
    membership_type: z.enum(MembershipType),
    totalDays: z.coerce.number().optional().default(12),
    durationDays: z.coerce.number().optional().default(30),
    price: z.coerce.number()
})

export type CreateMembershipDTOType = z.infer<typeof CreateMembershipDtoSchema>

