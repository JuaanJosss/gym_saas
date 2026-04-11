import z from "zod";
import { defaultQueryValues } from "../../../common/schemas/query.default.js";

export const ProductTypeQuerySchema = defaultQueryValues.extend({
    orderby: z.enum(['name', 'id']).optional().default('id')
})

export type ProductTypeQuerySchemaType = z.infer<typeof ProductTypeQuerySchema>