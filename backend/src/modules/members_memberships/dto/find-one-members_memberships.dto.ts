import z from "zod";

export const findOneMembersMembershipsDtoSchema = z.object({
    query: z.string().regex(/^[0-9a-zA-Z\s]+$/)
})

export type findOneMembersMembershipsDtoSchemaType = z.infer<typeof findOneMembersMembershipsDtoSchema>;