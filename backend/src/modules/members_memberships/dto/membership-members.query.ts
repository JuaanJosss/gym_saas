import z from "zod";
import { defaultQueryValues } from "../../../common/schemas/query.default.js";
import { patternValidator } from "../../../common/validators/queries.validator.js";

const orderBy = ['id', 'member_document', 'membership_type', 'status', 'document', 'start_date', 'end_date']

export const MembershipMemberQuerySchema = defaultQueryValues.extend({
    orderby: z.enum(orderBy).optional().default('id'),
    query: z.string().regex(patternValidator.regex).optional()
})


export type MembershipMemberQueryType = z.infer<typeof MembershipMemberQuerySchema>