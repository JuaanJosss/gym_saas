import z from "zod";

export const CreateMemberDtoSchema = z.object({
    firstname: z.string().min(1),
    lastname: z.string().min(1),
    document: z.string().regex(/^\d{7,11}$/, { message: 'El documento debe de tener 10 a 11 digitos' })
});

export type CreateMemberDTO = z.infer<typeof CreateMemberDtoSchema>
