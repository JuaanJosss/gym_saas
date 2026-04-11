import z from 'zod'

export const CreateProductDtoSchema = z.object({
    name: z.string(),
    price: z.coerce.number().positive(),
    stock: z.coerce.number().positive(),
    productTypeId: z.coerce.number().positive()
})

export type CreateProductDTOType = z.infer<typeof CreateProductDtoSchema>