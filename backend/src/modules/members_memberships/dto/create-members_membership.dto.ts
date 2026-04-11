import z from "zod";

export const CreateMembersMembershipDtoSchema = z.object({
    member_id: z.coerce.number().int(),
    membership_id: z.coerce.number().int(),
});

export type CreateMemberMembershipDTOType = z.infer<typeof CreateMembersMembershipDtoSchema>;
