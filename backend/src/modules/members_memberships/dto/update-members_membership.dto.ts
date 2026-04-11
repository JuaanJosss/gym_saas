import z from 'zod';
import { CreateMembersMembershipDtoSchema } from './create-members_membership.dto.js';

export const UpdateMembersMembershipDtoSchema = CreateMembersMembershipDtoSchema.partial();

export type UpdateMembersMembershipDtoType = z.infer<typeof UpdateMembersMembershipDtoSchema>
