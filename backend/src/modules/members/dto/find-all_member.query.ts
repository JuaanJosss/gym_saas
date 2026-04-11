import z from "zod";
import { defaultQueryValues } from "../../../common/schemas/query.default.js";
import { patternValidator } from "../../../common/validators/queries.validator.js";

export const valuesToSortMembers = ["firstname", "lastname", "document", "id"]

export const getMembersQuerySchema = defaultQueryValues.extend({
    orderby: z.enum(valuesToSortMembers).optional().default('id'),
    query: z.string().regex(patternValidator.regex).optional()
})

export type GetMembersQueryType = z.infer<typeof getMembersQuerySchema>