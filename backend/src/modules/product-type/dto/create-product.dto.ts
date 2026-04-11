import z from "zod";

export const CreateProductDtoSchema = z.object({
    name: z.string().min(1)
});

export type CreateProductDTOType = z.infer<typeof CreateProductDtoSchema>

