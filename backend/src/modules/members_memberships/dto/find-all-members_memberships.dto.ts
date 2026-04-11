import { Status } from "../../../generated/prisma/enums.js";
import z from "zod";

export const findAllMembersMembershipsDtoSchema = z.object({
    id: z.coerce.number(),
    member_document: z.string(),
    member_firstname: z.string(),
    member_lastname: z.string(),
    membership_type: z.string(),
    star_date: z.string().nullable().optional(),
    end_date: z.string().nullable().optional(),
    days_used: z.coerce.number().optional(),
    status: z.enum(Status)
});


export type findAllMembersMembershipsDtoSchemaType = z.infer<typeof findAllMembersMembershipsDtoSchema>