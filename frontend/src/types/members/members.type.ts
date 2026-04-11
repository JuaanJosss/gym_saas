import z from "zod";
import { CursorSchema } from "../common/common.types";

export const MembersSchema = z.object({
    id: z.number(),
    document: z.string(),
    firstname: z.string(),
    lastname: z.string(),
});


export const MemberResponseSchema = CursorSchema.extend({ data: z.array(MembersSchema) })

export type MemberResponseType = z.infer<typeof MemberResponseSchema>
export type MemberType = z.infer<typeof MembersSchema>;
export type MemberAddType = Pick<MemberType, 'firstname' | 'lastname' | 'document'>;