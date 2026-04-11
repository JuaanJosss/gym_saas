import z from "zod";
import { CreateProductDtoSchema } from "./create-product.dto.js";

export const UpdateProductTypeDto = CreateProductDtoSchema.partial()

export type UpdateProductTypeDTOType = z.infer<typeof UpdateProductTypeDto>