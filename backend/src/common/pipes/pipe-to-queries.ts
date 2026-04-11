import { BadRequestException, PipeTransform } from "@nestjs/common";
import z from "zod";

export class ZodValidatorPipe implements PipeTransform {
    constructor(private schema: z.ZodSchema) { }

    transform(value: unknown) {
        const result = this.schema.safeParse(value)

        if (!result.success) {
            const message = result.error.issues
                .map(e => e.message)
                .join(', ');

            throw new BadRequestException(message);


        }

        return result.data;
    }
}