import z from "zod";
import { defaultQueryValues } from "../../../common/schemas/query.default.js";

const orderByProduct = ['name', 'price', 'stock', 'productTypeId', 'id']

export const productQuerySchema = defaultQueryValues.extend({
    orderby: z.enum(orderByProduct).optional().default('id')
})

export type productQuerySchemaType = z.infer<typeof productQuerySchema>