import z from "zod";
import { CursorSchema } from "../common/common.types";

export enum membershipType { month = 'Mensualidad', ticket_12 = 'Tiquetera 12', ticket_16 = 'Tiquetera 16' }
export enum status { active = 'Activa', expired = 'Expirada', finished = 'Finalizada' }

export const membershipsSchema = z.object({
    id: z.number(),
    member_document: z.string(),
    member_firstname: z.string(),
    member_lastname: z.string(),
    membership_type: z.string(),
    status: z.enum(status),
    star_date: z.string().nullable().optional(),
    end_date: z.string().nullable().optional(),
    days_used: z.number().nullable().optional()
});

export const MembershipsResponseSchema = CursorSchema.extend({ data: z.array(membershipsSchema) })


export type MembershipsType = z.infer<typeof membershipsSchema>;
export type MembershipsResponseType = z.infer<typeof MembershipsResponseSchema> 