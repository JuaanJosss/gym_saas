import z from "zod";
import { CreateProductDtoSchema } from "./create-product.dto.js";

export const UpdateProductDtoSchema = CreateProductDtoSchema.partial();

export type UpdateProductDTOType = z.infer<typeof UpdateProductDtoSchema>
