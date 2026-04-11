import { SortOrder } from '../../generated/prisma/internal/prismaNamespace.js';
import z from "zod";

export const separator = '||'

export const defaultQueryValues = z.object({
    sort: z.enum(SortOrder).default('asc'),
    take: z.coerce.number().min(-12).max(12).int().default(12),
    cursor: z.string()
        .transform((val) => {
            const decoded = decodeURIComponent(val);
            const [value, id] = decoded.split(separator);
            return {
                value,
                id: Number(id)
            };
        }).optional(),
    direction: z.enum(['prev', 'next']).optional().default('next')
});

export type DefaultQueriesType = z.infer<typeof defaultQueryValues>