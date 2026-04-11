import { FilterValidator } from "@/src/validator/forms.validator";
import z from "zod";

export const filterFormSchema = z.object({
    filter: z.string().regex(FilterValidator.regex, FilterValidator.message).optional()
});

export const sortColumsSchema = z.object({
    ColumnSort: z.string().optional(),
    ColumnName: z.string().optional()
})


export type FilterFormType = z.infer<typeof filterFormSchema>
export type SortColumnType = z.infer<typeof sortColumsSchema>