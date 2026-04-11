import z from "zod";
import { MembershipType } from "../../../generated/prisma/enums.js";
import { defaultQueryValues } from "../../../common/schemas/query.default.js";

export const membershipQueryDtoSchema = defaultQueryValues.extend({
    orderby: z.enum([...Object.values(MembershipType), 'id']).optional().default('id'),
})

export type membershipQueryDtoType = z.infer<typeof membershipQueryDtoSchema>

