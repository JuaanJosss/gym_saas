import z from "zod"

export const CursorSchema = z.object({
    nextCursor: z.string().nullable().optional(),
    prevCursor: z.string().nullable().optional()
})

export const QueryParamsSchema = z.object({
    page: z.string().optional(),
    limit: z.string(),
    query: z.string().optional(),
    cursor: z.string().optional(),
    direction: z.enum(['prev', 'next']).optional(),
    orderby: z.string().optional(),
    sort: z.string().optional()
});

export type QueryParamsType = z.infer<typeof QueryParamsSchema>

export type DirectionType = QueryParamsType['direction']

export type CursorType = z.infer<typeof CursorSchema>

export const Period = z.enum(['DAYS', 'MONTHS'])
export const PeriodEnum = Period.enum
export type periodType = z.infer<typeof Period>